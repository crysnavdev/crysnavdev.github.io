class DCLogic {}
class Component extends DCLogic {
goDown = () => this.slideTo('about');
goMore = () => this.slideTo('more');
goContact = (event) => {
event.preventDefault();
this.slideTo('contact');
};
show = (key) => {
['dogs', 'reading', 'music', 'hobbies'].forEach((name) => {
const panel = document.getElementById('panel-' + name);
document.getElementById('tab-' + name).setAttribute('aria-pressed', String(name === key));
if (window.gsap) window.gsap.killTweensOf(panel);
panel.style.visibility = name === key ? 'visible' : 'hidden';
});
const panel = document.getElementById('panel-' + key);
if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
window.gsap.fromTo(panel, { opacity: 0, scale: 0.5, y: 80, rotation: -4 }, { opacity: 1, scale: 1, y: 0, rotation: 0, duration: 0.8, ease: 'back.out(1.6)' });
window.gsap.fromTo(panel.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.25, stagger: 0.12, ease: 'power2.out' });
};
toggleSound = () => {
const button = document.getElementById('sound');
button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
};
slideTo = (id) => {
const target = document.getElementById(id);
if (!target) return;
let box = target.parentElement;
while (box && !(box.scrollHeight > box.clientHeight && /(auto|scroll)/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
const page = document.scrollingElement;
const scroller = box && box !== document.body ? box : page;
const from = scroller.scrollTop;
const to = from + target.getBoundingClientRect().top - (scroller === page ? 0 : scroller.getBoundingClientRect().top);
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { scroller.scrollTop = to; return; }
let start = null;
const step = (now) => {
if (start === null) start = now;
const t = Math.min((now - start) / 900, 1);
const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
scroller.scrollTop = from + (to - from) * eased;
if (t < 1) requestAnimationFrame(step);
};
requestAnimationFrame(step);
};
renderVals() {
return {
goDown: this.goDown,
goMore: this.goMore,
goContact: this.goContact,
toggleSound: this.toggleSound,
show_dogs: () => this.show('dogs'),
show_reading: () => this.show('reading'),
show_music: () => this.show('music'),
show_hobbies: () => this.show('hobbies')
};
}
}
const handlers = new Component().renderVals();
document.querySelectorAll('[data-h]').forEach((el) => el.addEventListener('click', handlers[el.dataset.h]));
