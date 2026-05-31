import { useEffect, useState } from "react";

interface ShoppingResult {
    position: number
    title: string
    price: string
    source: string
    source_icon: string
    thumbnail: string
}

interface SerpApiResponse {
    shopping_results: ShoppingResult[]
}

function Preview() {
    const [data, setData] = useState<SerpApiResponse | null>(null)
    const params = {
        engine: "google_shopping",
        q: "laptop",
        hl: "id",
    }
    useEffect(() => {
        const queryString = new URLSearchParams(params).toString()
        fetch(`/api/search?${queryString}`)
            .then((res) => res.json())
            .then((result: SerpApiResponse) => {
                console.log(result)
                setData(result)
            })
            .catch((err) => console.error("Error:", err))
    }, [])
    if (!data) {
        return <h1>Loading...</h1>
    }
    return (
        <div>
            <img src={data.shopping_results[0].thumbnail} />
            <h2>{data.shopping_results[0].title}</h2>
            <p>{data.shopping_results[0].price}</p>
            <p><img src={data.shopping_results[0].source_icon}/> {data.shopping_results[0].source}</p>
        </div>
    )
} export default Preview