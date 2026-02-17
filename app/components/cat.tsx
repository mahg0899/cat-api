'use client'
import { useState, useEffect } from 'react'

const CAT_FACT_API_URL = 'https://catfact.ninja/fact'
const CAT_IMAGE_API_URL = 'https://cataas.com/cat/says/${firstWord}?fontSize=50&fontColor=white&json=true'

export function Cat() {
    const [fact, setFact] = useState<string | null>(null)
    const [imageUrl, setImageUrl] = useState<string | null>(null)

    useEffect(() => {
        fetch(CAT_FACT_API_URL)
            .then(res => res.json())
            .then(data => {
                const { fact } = data
                setFact(fact)
            })
    }, [])

    useEffect(() => {
        if (!fact) return

        const firstWord = fact.split(' ', 3).join(' ')

        fetch(CAT_IMAGE_API_URL.replace('${firstWord}', firstWord))
            .then(res => res.json())
            .then(response => {
                const { url } = response
                setImageUrl(url)
            })
    }, [fact])

    return (
        <div>
            <h2 className="text-center text-2xl font-bold py-4">Gatitos.exe</h2>
            {imageUrl && <img src={imageUrl} alt={`Image extracted using the first three words of ${fact}`} className="mx-auto rounded-lg" />}
            {fact && <p className="text-center py-4 w-[1200px]">{fact}</p>}
            <button className="mx-auto block bg-emerald-500 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded cursor-pointer mt-4" onClick={() => window.location.reload()}>Nuevo Gatito</button>
        </div>
    )
}