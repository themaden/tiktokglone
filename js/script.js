document.addEventListener('DOMContentLoaded', () => {
    const videosContainer = document.getElementById('videosContainer');

    const videosData = [
        {
            url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            channel: '@gemini_coder',
            description: 'Building a TikTok clone with HTML & CSS',
            likes: 123,
            comments: 45,
            shares: 67
        },
        {
            url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            channel: '@web_dev',
            description: 'Frontend development is awesome!',
            likes: 321,
            comments: 89,
            shares: 101
        },
        {
            url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            channel: '@nature_lover',
            description: 'Beautiful scenery #nature #travel',
            likes: 567,
            comments: 23,
            shares: 88
        }
    ];

    // Render Videos
    videosData.forEach(data => {
        const videoElement = document.createElement('div');
        videoElement.classList.add('video');
        videoElement.innerHTML = `
            <video class="video__player" loop src="${data.url}"></video>
            <div class="video__footer">
                <div class="video__footer-text">
                    <h3>${data.channel}</h3>
                    <p class="video__footer-description">${data.description}</p>
                </div>
            </div>
            <div class="video__sidebar">
                <div class="video__sidebar-button like-btn">
                    <span class="fa-solid fa-heart"></span>
                    <p>${data.likes}</p>
                </div>
                <div class="video__sidebar-button">
                    <span class="fa-solid fa-comment"></span>
                    <p>${data.comments}</p>
                </div>
                <div class="video__sidebar-button">
                    <span class="fa-solid fa-share"></span>
                    <p>${data.shares}</p>
                </div>
            </div>
        `;
        videosContainer.appendChild(videoElement);
    });

    const videos = document.querySelectorAll('.video');

    // Intersection Observer for Autoplay
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const videoPlayer = entry.target.querySelector('.video__player');
            if (entry.isIntersecting) {
                videoPlayer.play();
            } else {
                videoPlayer.pause();
                videoPlayer.currentTime = 0; // Reset video when scrolled away
            }
        });
    }, observerOptions);

    videos.forEach(video => {
        observer.observe(video);
        const videoPlayer = video.querySelector('.video__player');
        const likeBtn = video.querySelector('.like-btn');
        const likeIcon = likeBtn.querySelector('.fa-heart');
        const likeCount = likeBtn.querySelector('p');
        let isLiked = false;

        // Play/Pause on click
        videoPlayer.addEventListener('click', (e) => {
            // Prevent double click from triggering single click logic immediately if needed, 
            // but for simple play/pause it's usually fine.
            // We'll handle double click separately.
            if (videoPlayer.paused) {
                videoPlayer.play();
            } else {
                videoPlayer.pause();
            }
        });

        // Like Functionality
        const toggleLike = () => {
            if (!isLiked) {
                likeIcon.classList.add('liked');
                likeCount.textContent = parseInt(likeCount.textContent) + 1;
                isLiked = true;
            } else {
                likeIcon.classList.remove('liked');
                likeCount.textContent = parseInt(likeCount.textContent) - 1;
                isLiked = false;
            }
        };

        likeBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling to video click
            toggleLike();
        });

        // Double Click to Like
        let lastClickTime = 0;
        video.addEventListener('click', (e) => {
            const currentTime = new Date().getTime();
            const timeDiff = currentTime - lastClickTime;

            if (timeDiff < 300 && timeDiff > 0) {
                // Double click detected
                if (!isLiked) {
                    toggleLike();
                }
                createBigHeart(e.clientX, e.clientY);
            }
            lastClickTime = currentTime;
        });
    });

    function createBigHeart(x, y) {
        const heart = document.createElement('i');
        heart.classList.add('fa-solid', 'fa-heart', 'big-heart');
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
});
