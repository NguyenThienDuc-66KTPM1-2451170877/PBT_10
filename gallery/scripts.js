// =====================
// STATE
// =====================

let page = 1;
let isLoading = false;

const LIMIT = 20;

const gallery =
    document.getElementById("gallery");

const loading =
    document.getElementById("loading");

// =====================
// FETCH PHOTOS
// =====================

async function loadMorePhotos(){

    if(isLoading) return;

    isLoading = true;

    showLoading();

    try{

        const response =
            await fetch(
                `https://picsum.photos/v2/list?page=${page}&limit=${LIMIT}`
            );

        if(!response.ok){
            throw new Error(
                "Không thể tải ảnh"
            );
        }

        const photos =
            await response.json();

        renderPhotos(photos);

        page++;

    }
    catch(error){

        console.error(error);

    }
    finally{

        hideLoading();

        isLoading = false;
    }
}

// =====================
// RENDER
// =====================

function renderPhotos(photos){

    photos.forEach(photo => {

        const card =
            document.createElement("div");

        card.className = "photo";

        card.innerHTML = `

            <img
                data-src="${photo.download_url}"
                alt="${photo.author}"
            >

            <p>${photo.author}</p>

        `;

        const img =
            card.querySelector("img");

        imageObserver.observe(img);

        card.addEventListener(
            "click",
            ()=>{
                openLightbox(
                    photo.download_url
                );
            }
        );

        gallery.appendChild(card);
    });
}

// =====================
// LOADING UI
// =====================

function showLoading(){

    loading.style.display = "block";
}

function hideLoading(){

    loading.style.display = "none";
}

// =====================
// LIGHTBOX
// =====================

function openLightbox(url){

    const modal =
        document.createElement("div");

    modal.className = "lightbox";

    modal.innerHTML = `
        <span class="close">✖</span>

        <img src="${url}">
    `;

    document.body.appendChild(modal);

    modal
        .querySelector(".close")
        .addEventListener(
            "click",
            ()=>modal.remove()
        );

    modal.addEventListener(
        "click",
        (e)=>{

            if(e.target === modal){

                modal.remove();
            }
        }
    );
}

// =====================
// LAZY LOAD IMAGES
// =====================

const imageObserver =
new IntersectionObserver(

    (entries,observer)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                const img =
                    entry.target;

                img.src =
                    img.dataset.src;

                observer.unobserve(img);
            }
        });

    },

    {
        threshold:0.1
    }
);

// =====================
// INFINITE SCROLL
// =====================

const observer =
new IntersectionObserver(

    (entries)=>{

        if(
            entries[0].isIntersecting
        ){

            loadMorePhotos();
        }
    },

    {
        rootMargin:"300px"
    }
);

observer.observe(
    document.querySelector(
        "#load-trigger"
    )
);

// =====================
// START
// =====================

loadMorePhotos();