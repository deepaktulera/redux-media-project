import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;

export async function fetchPhotos(query , page=1, per_page=12) {
    const responce = await axios.get('https://api.unsplash.com/search/photos', {
        params:{query,page,per_page},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })
    
    return responce.data.results.map((item)=>({
        id:item.id,
        title:item.alt_description,
        type:'photos',
        thumbnail:item.slug,
        src:item.urls.regular,
        url:item.links.html
    }));
}

export async function fetchVideos(query , page=1, per_page=12) {
    const responce = await axios.get('https://api.pexels.com/v1/videos/search', {
        params:{query,page,per_page},
        headers:{Authorization: PEXELS_KEY}
    })
    
    console.log(responce.data.videos);
    return responce.data.videos.map((item) =>({
        id:item.id,
        type:'videos',
        title:item.user.name,
        thumbnail:item.image,
        src:item.video_files[0]?.link,
        url:item.url
    }));
}