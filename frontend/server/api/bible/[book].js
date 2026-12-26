
export default defineEventHandler((event) => {
    //nitro
    const book = getRouterParam(event, 'book')
    if (!book || !/^[a-z0-9]+$/i.test(book)) { 
        throw createError({
            statusCode: 400,
            statusMessage: `Nombre de libro inválido: ${book}`
        })
    }
    //early return, condicionales negativas para seguir el flujo normal del código
    const storage = useStorage("assets:server")// storage de assets
    const data = storage.getItem(`bible/${book}.json`)
    if (!data) {
        throw createError({
            statusCode: 404,
            statusMessage: `Libro no encontrado: ${book}`
        })
    }

    return data
 })