const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

let mouseX = 0;
let mouseY = 0;

let followerX = 0;
let followerY = 0;


/* マウス位置を取得 */

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = `${mouseX}px`;
  cursor.style.top = `${mouseY}px`;
});


/* 遅れて追従させる */

function animateFollower() {

  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  // 追従速度
 
  follower.style.left = `${followerX}px`;
  follower.style.top = `${followerY}px`;

  requestAnimationFrame(animateFollower);
}

animateFollower();


/* リンクに乗ったとき */

const links = document.querySelectorAll("a");

links.forEach((link) => {

  link.addEventListener("mouseenter", () => {
    follower.classList.add("is-hover");
  });

  link.addEventListener("mouseleave", () => {
    follower.classList.remove("is-hover");
  });

});   


const nav = document.querySelector(".header__inner");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    nav.classList.add("is-scrolled");
  } else {
    nav.classList.remove("is-scrolled");
  }

});