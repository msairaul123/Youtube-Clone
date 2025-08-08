const videos = [
  {
    title: "Learn HTML in 10 Minutes!",
    channel: "CodeAcademy",
    thumbnail: "https://i.ytimg.com/vi/UB1O30fR-EE/hqdefault.jpg"
  },
  {
    title: "CSS Crash Course For Beginners",
    channel: "Traversy Media",
    thumbnail: "https://i.ytimg.com/vi/yfoY53QXEnI/hqdefault.jpg"
  },
  {
    title: "JavaScript Tutorial for Beginners",
    channel: "Programming with Mosh",
    thumbnail: "https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg"
  },
  {
    title: "Responsive Web Design",
    channel: "freeCodeCamp.org",
    thumbnail: "https://i.ytimg.com/vi/srvUrASNj0s/hqdefault.jpg"
  },
  {
    title: "React JS Crash Course",
    channel: "Net Ninja",
    thumbnail: "https://i.ytimg.com/vi/w7ejDZ8SWv8/hqdefault.jpg"
  },
  {
    title: "Node.js in 100 Seconds",
    channel: "Fireship",
    thumbnail: "https://i.ytimg.com/vi/TlB_eWDSMt4/hqdefault.jpg"
  }
];

const videosSection = document.querySelector('.videos');
videos.forEach(video => {
  const card = document.createElement('div');
  card.className = 'video-card';
  card.innerHTML = `
    <img class="thumbnail" src="${video.thumbnail}" alt="${video.title}">
    <div class="video-info">
      <div class="video-title">${video.title}</div>
      <div class="channel-name">${video.channel}</div>
    </div>
  `;
  videosSection.appendChild(card);
});
