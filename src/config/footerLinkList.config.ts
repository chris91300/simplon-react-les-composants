import { android, blog, bluesky, brand, community, donate, github, instagram, ios, legal, linux, macos, mastodon, support, twitter, windows, work } from "./link.config"

export type Link = {
        href: string,
        title: string,
        text: string
    }

export type LinkListContainerType = {
    title: string,
    linkList: Link[]
}
// LES LINKS SONT FAIT. IL FAUT LES INCORPORER ET
// VOIR POUR REMPLACER LES PROPRES DANS LES COMPOSANTS
export const organisation: LinkListContainerType = {
    title: "Organisation",
    linkList: [
        {
            text: "Faire un don",
            href: donate,
            title: donate
        },
        {
            text: "Carrières",
            href: work,
            title: work
        },
        {
            text: "Blog",
            href: blog,
            title: blog
        },
        {
            text: "Actifs de la marque",
            href: brand,
            title: brand
        },
        {
            text: "Conditions générales d’utilisation et règles de confidentialité",
            href: legal,
            title: legal
        }        
    ]
}

export const download: LinkListContainerType = {
    title: "Téléchargement",
    linkList: [
        {
            text: "Android",
            href: android,
            title: android
        },
        {
            text: "iPhone & iPad",
            href: ios,
            title: ios
        },
        {
            text: "Windows",
            href: windows,
            title: windows
        },
        {
            text: "Mac",
            href: macos,
            title: macos
        }  ,
        {
            text: "Linux",
            href: linux,
            title: linux
        }       
    ]
}

export const socialMedia: LinkListContainerType = {
    title: "Réseaux sociaux",
    linkList: [
        {
            text: "Bluesky",
            href: bluesky,
            title: bluesky
        },
        {
            text: "GitHub",
            href: github,
            title: github
        },
        {
            text: "Instagram",
            href: instagram,
            title: instagram
        },
        {
            text: "Mastodon",
            href: mastodon,
            title: mastodon
        }  ,
        {
            text: "X",
            href: twitter,
            title: twitter
        }       
    ]
}

export const help: LinkListContainerType = {
    title: "Aide",
    linkList: [
        {
            text: "Centre d’assistance",
            href: support,
            title: support
        },
        {
            text: "Communauté",
            href: community,
            title: community
        }
    ]
}