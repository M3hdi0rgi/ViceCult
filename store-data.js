window.CC = (() => {
    const c = window.CULT_CONFIG || {};
    const configured = !!(c.url && c.anonKey);

    async function request(path, {
        token,
        method = 'GET',
        body,
        headers = {}
    } = {}) {
        const r = await fetch(
            c.url.replace(/\/$/, '') + path,
            {
                method,
                headers: {
                    apikey: c.anonKey,
                    ...(token ? {
                        Authorization: 'Bearer ' + token
                    } : {}),
                    'Content-Type': 'application/json',
                    ...headers
                },
                body: body === undefined
                    ? undefined
                    : JSON.stringify(body)
            }
        );

        if (!r.ok) {
            throw Error((await r.text()).slice(0, 400));
        }

        const raw = await r.text();
        return raw ? JSON.parse(raw) : null;
    }

    return {
        configured,
        request,

        async read(table, fallback) {
            if (!configured) return fallback;

            try {
                return await request(
                    '/rest/v1/' + table +
                    '?select=*&order=position.asc'
                );
            } catch (e) {
                console.warn(e);
                return fallback;
            }
        }
    };
})();
