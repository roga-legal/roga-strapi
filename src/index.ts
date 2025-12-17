// import type { Core } from '@strapi/strapi';

// OpenAPI Spec Generator
const generateOpenAPISpec = (strapi) => {
  const spec = {
    openapi: '3.0.0',
    info: {
      title: 'Roga content API',
      version: '1.0.0',
      description: 'API Documentation for Strapi 5',
      contact: { name: 'API Support', email: '' },
    },
    servers: [{ url: process.env.API_URL || 'http://localhost:1337', description: 'API Server' }],
    tags: [],
    paths: {},
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {},
    },
  };

  const contentTypes = strapi.contentTypes;
  const processedTags = new Set();

  Object.entries(contentTypes).forEach(([uid, contentType]: [string, any]) => {
    if (!uid.startsWith('api::')) return;

    const parts = uid.split('::');
    const apiName = parts[1];
    const singularName = contentType.info.singularName;
    const pluralName = contentType.info.pluralName;
    const displayName = contentType.info.displayName;
    const isSingleType = contentType.kind === 'singleType';

    if (!processedTags.has(apiName)) {
      spec.tags.push({ 
        name: apiName, 
        description: `${displayName} endpoints${isSingleType ? ' (Single Type - solo una instancia)' : ''}` 
      });
      processedTags.add(apiName);
    }

    // Generate basic schema
    const attributes = contentType.attributes || {};
    const properties = {};
    Object.entries(attributes).forEach(([key, attr]: [string, any]) => {
      if (['createdAt', 'updatedAt', 'publishedAt', 'createdBy', 'updatedBy'].includes(key)) return;
      properties[key] = { type: 'string' };
    });

    spec.components.schemas[singularName] = { type: 'object', properties };

    const basePath = `/api/${isSingleType ? singularName : pluralName}`;

    // SINGLE TYPE: Solo GET y PUT (no POST, no DELETE, no list)
    if (isSingleType) {
      spec.paths[basePath] = {
        get: {
          tags: [apiName],
          summary: `Get ${displayName}`,
          description: `Obtiene la única instancia de ${displayName}. Single Types no tienen múltiples documentos.`,
          parameters: [
            { 
              name: 'populate', 
              in: 'query', 
              schema: { type: 'string' },
              description: 'Relaciones a poblar. Usa "*" para todas, "deep" para anidadas.',
              example: '*'
            },
          ],
          responses: {
            200: {
              description: 'Success',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
            404: { description: 'Not found - El contenido aún no ha sido creado' },
          },
          security: [{ bearerAuth: [] }],
        },
        put: {
          tags: [apiName],
          summary: `Update ${displayName}`,
          description: `Actualiza la única instancia de ${displayName}. Single Types no se crean/eliminan, solo se actualizan.`,
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { 
                  type: 'object', 
                  required: ['data'],
                  properties: { data: { $ref: `#/components/schemas/${singularName}` } } 
                },
              },
            },
          },
          responses: { 
            200: { 
              description: 'Updated successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            },
            400: { description: 'Bad request - Validation error' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
          },
          security: [{ bearerAuth: [] }],
        },
      };
    } 
    // COLLECTION TYPE: CRUD completo con list + documentId
    else {
      // Collection list endpoint
      spec.paths[basePath] = {
        get: {
          tags: [apiName],
          summary: `Get all ${pluralName}`,
          description: `Lista todos los ${pluralName}. Soporta filtrado, ordenación y paginación.`,
          parameters: [
            { 
              name: 'populate', 
              in: 'query', 
              schema: { type: 'string' },
              description: 'Relaciones a poblar',
              example: '*'
            },
            { 
              name: 'filters', 
              in: 'query', 
              schema: { type: 'object' }, 
              style: 'deepObject',
              description: 'Filtros a aplicar (ej: filters[title][$contains]=texto)'
            },
            { 
              name: 'sort', 
              in: 'query', 
              schema: { type: 'string' },
              description: 'Ordenar por campo (ej: createdAt:desc)',
              example: 'createdAt:desc'
            },
            { 
              name: 'pagination[page]', 
              in: 'query', 
              schema: { type: 'integer', minimum: 1, default: 1 },
              description: 'Número de página'
            },
            { 
              name: 'pagination[pageSize]', 
              in: 'query', 
              schema: { type: 'integer', minimum: 1, maximum: 100, default: 25 },
              description: 'Elementos por página'
            },
          ],
          responses: {
            200: {
              description: 'Success',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { type: 'array', items: { $ref: `#/components/schemas/${singularName}` } },
                      meta: { 
                        type: 'object',
                        properties: {
                          pagination: {
                            type: 'object',
                            properties: {
                              page: { type: 'integer' },
                              pageSize: { type: 'integer' },
                              pageCount: { type: 'integer' },
                              total: { type: 'integer' },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
          },
          security: [{ bearerAuth: [] }],
        },
        post: {
          tags: [apiName],
          summary: `Create ${singularName}`,
          description: `Crea una nueva instancia de ${singularName}.`,
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { 
                  type: 'object', 
                  required: ['data'],
                  properties: { data: { $ref: `#/components/schemas/${singularName}` } } 
                },
              },
            },
          },
          responses: { 
            200: { 
              description: 'Created successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            },
            400: { description: 'Bad request - Validation error' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
          },
          security: [{ bearerAuth: [] }],
        },
      };

      // Single document endpoints (by documentId)
      spec.paths[`${basePath}/{documentId}`] = {
        get: {
          tags: [apiName],
          summary: `Get ${singularName} by documentId`,
          description: `Obtiene un ${singularName} específico por su documentId (UUID). **IMPORTANTE**: En Strapi 5 se usa documentId (UUID string), NO el id numérico.`,
          parameters: [
            { 
              name: 'documentId', 
              in: 'path', 
              required: true, 
              schema: { type: 'string' }, 
              description: 'documentId del documento (UUID string). NO uses el id numérico.',
              example: 'abc123def456'
            },
            { 
              name: 'populate', 
              in: 'query', 
              schema: { type: 'string' },
              description: 'Relaciones a poblar',
              example: '*'
            },
          ],
          responses: { 
            200: { 
              description: 'Success',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            }, 
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
            404: { description: 'Document not found' } 
          },
          security: [{ bearerAuth: [] }],
        },
        put: {
          tags: [apiName],
          summary: `Update ${singularName}`,
          description: `Actualiza un ${singularName} existente por su documentId.`,
          parameters: [
            { 
              name: 'documentId', 
              in: 'path', 
              required: true, 
              schema: { type: 'string' },
              description: 'documentId del documento (UUID string)',
              example: 'abc123def456'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { 
                  type: 'object', 
                  required: ['data'],
                  properties: { data: { $ref: `#/components/schemas/${singularName}` } } 
                },
              },
            },
          },
          responses: { 
            200: { 
              description: 'Updated successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            },
            400: { description: 'Bad request - Validation error' },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
            404: { description: 'Document not found' },
          },
          security: [{ bearerAuth: [] }],
        },
        delete: {
          tags: [apiName],
          summary: `Delete ${singularName}`,
          description: `Elimina un ${singularName} por su documentId.`,
          parameters: [
            { 
              name: 'documentId', 
              in: 'path', 
              required: true, 
              schema: { type: 'string' },
              description: 'documentId del documento (UUID string)',
              example: 'abc123def456'
            }
          ],
          responses: { 
            200: { 
              description: 'Deleted successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      data: { $ref: `#/components/schemas/${singularName}` },
                      meta: { type: 'object' },
                    },
                  },
                },
              },
            },
            401: { description: 'Unauthorized' },
            403: { description: 'Forbidden' },
            404: { description: 'Document not found' },
          },
          security: [{ bearerAuth: [] }],
        },
      };
    }
  });

  return spec;
};

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }) {
    // Register Swagger UI routes
    strapi.server.routes([
      {
        method: 'GET',
        path: '/swagger',
        handler: async (ctx) => {
          ctx.type = 'html';
          ctx.body = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ROGA LEGAL STRAPI API - Swagger UI</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  <style>
    body {
      margin: 0;
      padding: 0;
    }
    .topbar {
      display: none;
    }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function() {
      const ui = SwaggerUIBundle({
        url: '/swagger/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout",
        defaultModelsExpandDepth: 1,
        defaultModelExpandDepth: 1,
        docExpansion: "list",
        filter: true,
        persistAuthorization: true,
      });
      window.ui = ui;
    };
  </script>
</body>
</html>
          `;
        },
        config: {
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/swagger/openapi.json',
        handler: async (ctx) => {
          const spec = generateOpenAPISpec(strapi);
          ctx.body = spec;
        },
        config: {
          auth: false,
        },
      },
    ]);
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
};
