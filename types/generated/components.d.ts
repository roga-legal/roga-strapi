import type { Schema, Struct } from '@strapi/strapi';

export interface SharedFileAttachment extends Struct.ComponentSchema {
  collectionName: 'components_shared_file_attachments';
  info: {
    description: 'Componente para adjuntar archivos con t\u00EDtulo y descripci\u00F3n. \u00DAtil para documentos legales, PDFs, contratos de ejemplo, sentencias, etc.';
    displayName: 'Archivo Adjunto';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 300;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Campos SEO reutilizables para optimizaci\u00F3n en buscadores y redes sociales. Incluye metadatos, Open Graph y configuraci\u00F3n de indexaci\u00F3n.';
    displayName: 'SEO';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaRobots: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'index, follow'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.file-attachment': SharedFileAttachment;
      'shared.seo': SharedSeo;
    }
  }
}
