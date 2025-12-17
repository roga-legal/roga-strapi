export default {
  beforeCreate(event) {
    const { data } = event.params;
    // Auto-generar slug si no existe
    if (data.title && !data.slug) {
      data.slug = data.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
    }
  },
  beforeUpdate(event) {
    const { data } = event.params;
    // Actualizar slug si el título cambia
    if (data.title && !data.slug) {
      data.slug = data.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
    }
  },
};
