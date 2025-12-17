export default {
  beforeCreate(event) {
    const { data } = event.params;
    // Auto-generar slug si no existe
    if (data.name && !data.slug) {
      data.slug = data.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
    }
  },
  beforeUpdate(event) {
    const { data } = event.params;
    // Actualizar slug si el nombre cambia
    if (data.name && !data.slug) {
      data.slug = data.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
    }
  },
};
