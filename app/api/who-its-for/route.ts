import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[points][populate]=*&populate[Button][populate]=*&populate[Cards][populate]=*&populate[Features][populate][feature_images][populate]=*&populate[ParentCard][populate]=*&populate[AdminCard][populate]=*&populate[Management_Card][populate]=*'
        const endpoint = `/api/who-its-for-section?${query}`
        const json = await fetchStrapi(endpoint, {
            next: { revalidate: 300 }
        })

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null }, {
                status: 200,
                headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' }
            })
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

        // Helper to map role features
        const mapRoleFeatures = (list: any[]) => {
            if (!Array.isArray(list)) return []
            return list.map((item: any) => {
                const iconRes = item.icon || item.Icon || item.Icons
                const iconData = iconRes?.data || iconRes
                let iconUrl = ""
                if (Array.isArray(iconData) && iconData.length > 0) {
                    const media = iconData[0]
                    iconUrl = media.attributes?.url || media.url || ""
                } else if (iconData && !Array.isArray(iconData)) {
                    iconUrl = iconData.attributes?.url || iconData.url || ""
                }
                return {
                    title: item.card_title || "",
                    description: item.card_description || "",
                    icon: getStrapiMediaUrl(iconUrl) || ""
                }
            })
        }

        // Map the repeatable 'Features' component (Key Features)
        const firstFeatureGroup = Array.isArray(itemData.Features) ? itemData.Features[0] : null
        const keyFeaturesCards = Array.isArray(itemData.Features)
            ? itemData.Features.flatMap((group: any) => {
                const images = Array.isArray(group.feature_images)
                    ? group.feature_images.map((fi: any) => {
                        const imageSource = fi.image?.data || fi.image;
                        let url = "";

                        if (Array.isArray(imageSource) && imageSource.length > 0) {
                            const media = imageSource[0];
                            url = media.attributes?.url || media.url || "";
                        } else if (imageSource && !Array.isArray(imageSource)) {
                            url = imageSource.attributes?.url || imageSource.url || "";
                        }

                        return {
                            title: "",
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
                roles: {
                    teachers: {
                        title: itemData.Title_Teacher || "",
                        description: itemData.Discription || "",
                        features: mapRoleFeatures(itemData.Cards)
                    },
                    parents: {
                        title: itemData.Title_Parents || "",
                        description: itemData.Discription_Parents || "",
                        features: mapRoleFeatures(itemData.ParentCard)
                    },
                    admin: {
                        title: itemData.Title_Admin || "",
                        description: itemData.Discription_Admin || "",
                        features: mapRoleFeatures(itemData.AdminCard)
                    },
                    management: {
                        title: itemData.Title_Management || "",
                        description: itemData.Discription_Management || "",
                        features: mapRoleFeatures(itemData.Management_Card)
                    }
                },
                keyFeatures: keyFeaturesCards,
                keyFeaturesTitle: firstFeatureGroup?.title || "Key Features",
                keyFeaturesDescription: firstFeatureGroup?.Description || ""
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error('Error fetching Who Its For Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
