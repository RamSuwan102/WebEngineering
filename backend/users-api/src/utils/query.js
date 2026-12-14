
export const parsePagination = (query) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(query.limit, 10) || 10)
  );

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
};

export const paginate = (items, pagination) => {
  const { offset, limit, page } = pagination;

  return {
    data: items.slice(offset, offset + limit),
    pagination: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
};

export const pageLinks = (req, meta) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(req.query ?? {})) {
    if (typeof value === 'string' || typeof value === 'number') {
      query.set(key, String(value));
    }
  }

  const linkFor = (page) => {
    const params = new URLSearchParams(query);
    params.set('page', String(page));
    params.set('limit', String(meta.limit));
    return `${req.baseUrl}?${params.toString()}`;
  };

  return {
    first: linkFor(1),
    previous: meta.page > 1 ? linkFor(meta.page - 1) : null,
    current: linkFor(meta.page),
    next: meta.page < meta.totalPages ? linkFor(meta.page + 1) : null,
    last: linkFor(meta.totalPages),
  };
};

export const sortItems = (items, sortBy = 'createdAt', order = 'asc') => {
  const direction = order === 'desc' ? -1 : 1;

  return [...items].sort((a, b) => {
    const first = a[sortBy] ?? '';
    const second = b[sortBy] ?? '';

    return String(first).localeCompare(String(second)) * direction;
  });
};
