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

    // Calcular tiempo de lectura aproximado si hay contenido
    if (data.content && !data.readingTime) {
      const wordsPerMinute = 200;
      const textContent = data.content.replace(/<[^>]*>/g, '');
      const wordCount = textContent.split(/\s+/).length;
      data.readingTime = Math.ceil(wordCount / wordsPerMinute);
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

    // Recalcular tiempo de lectura si el contenido cambia
    if (data.content) {
      const wordsPerMinute = 200;
      const textContent = data.content.replace(/<[^>]*>/g, '');
      const wordCount = textContent.split(/\s+/).length;
      data.readingTime = Math.ceil(wordCount / wordsPerMinute);
    }
  },
};
