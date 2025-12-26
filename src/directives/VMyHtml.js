export default class VMyHtml {
  static VMyHtml(el, binding, vnode) {
    setTimeout(() => {
      el.innerHTML = el.innerText
    }, 50)
  }

  static textToHtml(str) {
    if (!str) return
    const parser = new DOMParser();
    const doc = parser.parseFromString(str, 'text/html');
    return doc.body.innerHTML;
  }

  static textToHtml2(str) {
    if (!str) return
    let dom = document.createElement('div');
    dom.innerHTML = str;
    return dom;
  }
}