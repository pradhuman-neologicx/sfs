import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[points][populate]=*&populate[Button][populate]=*&populate[Cards][populate]=*&populate[Features][populate][feature_images][populate]=*'
        const endpoint = `/api/who-its-for-section?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        // Map the repeatable 'points' component (Target_group)
        const points = Array.isArray(itemData.points)
            ? itemData.points.map((item: any) => ({
                name: item.name || "",
                icon: getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url) || ""
            }))
            : []

        // Map the repeatable 'Button' component
        const buttons = Array.isArray(itemData.Button)
            ? itemData.Button.map((item: any) => ({
                title: item.Label || "",
                icon: getStrapiMediaUrl(item.Icon?.data?.attributes?.url || item.Icon?.url) || ""
            }))
            : []

        // Map the repeatable 'Cards' component (Focus_card)
        const cards = Array.isArray(itemData.Cards)
            ? itemData.Cards.map((item: any) => ({
                title: item.card_title || "",
                description: item.card_description || "",
                icon: getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url) || ""
            }))
            : []

        // Map the repeatable 'Features' component (Key Features)
        // We flatten the nested feature_images to treat each image as a card
        const firstFeatureGroup = Array.isArray(itemData.Features) ? itemData.Features[0] : null
        const keyFeaturesCards = Array.isArray(itemData.Features)
            ? itemData.Features.flatMap((group: any) => {
                const images = Array.isArray(group.feature_images)
                    ? group.feature_images.map((fi: any) => {
                        // Handle both fi.image.data (v4) and direct fi.image array (v5/pre-populated)
                        const imageSource = fi.image?.data || fi.image;
                        let url = "";

                        if (Array.isArray(imageSource) && imageSource.length > 0) {
                            const media = imageSource[0];
                            url = media.attributes?.url || media.url || "";
                        } else if (imageSource && !Array.isArray(imageSource)) {
                            url = imageSource.attributes?.url || imageSource.url || "";
                        }

                        return {
                            title: "", // Titles are not present in the nested component in Strapi
                            description: "",
                            image: getStrapiMediaUrl(url) || ""
                        }
                    })
                    : []
                return images
            }).filter((card: any) => card.image !== "")
            : []

        return NextResponse.json({
            data: {
                title: itemData.title || "",
                points: points,
                buttons: buttons,
                roleTitle: itemData.Title_Teacher || "",
                roleDescription: itemData.Discription || "",
                roleFeatures: cards,
                keyFeatures: keyFeaturesCards,
                keyFeaturesTitle: firstFeatureGroup?.title || "Key Features",
                keyFeaturesDescription: firstFeatureGroup?.Description || ""
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Who Its For Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
