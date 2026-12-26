window.MathJax = {
    // loader: {
    //     load: ['ui/lazy']
    // },
    tex: {
        // tags: 'ams',
        inlineMath: [['$', '$']],
    }
};

let subjects = document.querySelectorAll('div[subject]'),
    checksum = {
        visuals: 0,
        equations: 0
    };

console.log('Assign numbering - equations');
let chapter = 0, count = 0;
document.querySelectorAll('eq, h2:not([noNumber])').forEach(e => {
    if (e.tagName === 'H2') { chapter++; count = 0; return; }
    count++; checksum.equations++;

    // Create equation
    e.innerHTML = `
        \\begin{equation*}\\begin{aligned} ${e.innerHTML} \\end{aligned}\\end{equation*}`;

    let id = e.id,
        ref = `${chapter}.${count}`,
        aside = document.createElement('aside'),
        desc = e.querySelector('aside');

    aside.id = `eq-${ref}`;
    aside.innerHTML = `<span>(${ref})</span>`;

    if (desc) {
        aside.innerHTML += `<small>${desc.innerHTML}</small>`;
        desc.remove();
    }

    e.insertAdjacentElement('beforebegin', aside);

    if (id === '') return; // only link references if the equation has an id
    aside.addEventListener('click', () => {
        window.location.hash = `#eq-${ref}`;
    });

    // Add text to link references
    document.querySelectorAll('a#' + id).forEach(a => {
        a.innerText = `Equation ${chapter}.${count}`;
    });
});

// Render equations
var script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js';
script.async = true;
document.head.appendChild(script);

console.log('Assign numbering - figures');
chapter = 0, count = 0;
document.querySelectorAll('figure:not([comic]), h2:not([noNumber])').forEach(e => {
    if (e.tagName === 'H2') { chapter++; count = 0; return; }
    count++; checksum.visuals++;

    let ref = `Figure ${chapter}.${count}`,
        src = e.querySelector('img').getAttribute('src').split('/').slice(-2),
        caption = e.querySelector('figcaption');
    e.id = 'fig-' + src[0] + src[1].split('.')[0];
    caption.innerHTML = `<b>${ref}</b>: ${caption.innerText}`;

    // Add text to links that is referencing figures
    document.querySelectorAll(`a[href="#${e.id}"]`).forEach(a => {
        a.innerText = ref;
    });
});

console.log('Assign numbering - tables');
chapter = 0, count = 0;
document.querySelectorAll('table, h2:not([noNumber])').forEach(e => {
    if (e.tagName === 'H2') { chapter++; count = 0; return; }
    count++; checksum.visuals++;

    let ref = `Table ${chapter}.${count}`,
        caption = e.querySelector('caption');
    caption.innerHTML = `<b>${ref}</b>: ${caption.innerText}`;

    // Add text to links that is referencing tables
    document.querySelectorAll(`a[href="#${e.id}"]`).forEach(a => {
        a.innerText = ref;
    });
});

console.log('Assign numbering - notes');
chapter = 0, count = 0;
document.querySelectorAll('note, h2:not([noNumber])').forEach(e => {
    if (e.tagName === 'H2') { chapter++; count = 0; return; }
    count++;

    let ref = `${chapter}.${count}`,
        content = e.innerHTML,
        pElement = e.parentElement,
        aside = document.createElement('aside');

    e.innerHTML = `[${ref}]`;

    aside.id = `note-${ref}`;
    aside.addEventListener('click', () => {
        window.location.hash = `#note-${ref}`;
    });
    aside.innerHTML = `<b>[${ref}]</b> ${content}`;

    pElement.insertAdjacentElement('beforebegin', aside);
});

console.log('Assign link reference - chapters and sections')
document.querySelectorAll('a').forEach(a => {
    let href = a.getAttribute('href');
    if (!href.startsWith('#')) return;
    let elm = document.querySelector(`[id="${href.slice(1)}"]`);

    if (!elm) {
        // Broken link check
        a.parentElement.classList.add('error');
        a.parentElement.title = 'This paragraph contains broken link';
        a.innerText = a.getAttribute('href');
        console.log(a);
    } else if (a.innerText !== '')
        return; // Don't overwrite existing text
    else if (elm.tagName == 'DIV')
        a.innerText = `Chapter ${href.slice(1)}`
    else if (elm.tagName == 'H3')
        a.innerText = `Section "${elm.innerText}"`;
});

console.log('Generate table of contents');
let toc = document.querySelector('nav');
if (toc) {
    chapter = 0;
    document.querySelectorAll('h1, h2:not([noNumber])').forEach(e => {
        if (e.tagName === 'H1') {
            toc.innerHTML += `<span>${e.innerText}</span>`;
        } else {
            chapter++;
            toc.innerHTML +=
                `<p><a href="#${e.parentElement.id}">
                    <b>${chapter}</b>.<nbp>
                    ${e.innerText}
                </a></p>`;
        }
    });
}

function navWebScroll() {
    let previousElm = null;
    for (let e of [...document.querySelectorAll('h2:not([noNumber])') ]) {
        let bound = e.getBoundingClientRect();
        if (bound.top < 0) {
            previousElm = e;
            continue
        }

        if (previousElm)
            previousElm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else
            window.scrollTo({ top: 0, behavior: 'smooth' });
        return
    }
}

(async () => {
    // Handle version
    let sha = await fetch('https://api.github.com/repos/LukeNK/n-week-project/git/trees/main?recursive=1');
    sha = await sha.json();
    sha = sha.sha;

    let date = new Date();
    document.querySelector('time').setAttribute('datetime', date.toISOString());
    document.querySelector('time').innerHTML = sha.slice(0, 7).toUpperCase();
    checksum = document.querySelectorAll('h1, h2, h3, h4, h5, h6').length.toString(16).toUpperCase()
        + '.'
        + checksum.visuals.toString(16).toUpperCase() + '+'
        + checksum.equations.toString(16).toUpperCase();
    if (!window.location.href.includes('lukenk.github.io'))
        document.querySelector('time').innerHTML +=
            '<br>(downstream '+ checksum + ')';
    else console.log('Checksum:', checksum);
})();

window.onload = () => {
    // create a time out to scroll to the hash after the page is loaded
    setTimeout(() => {
        try {
            document.getElementById(window.location.hash.slice(1))
            .scrollIntoView()
        } catch (err) {
            console.info('No hash to scroll')
        }
        document.querySelector('main').classList.remove('loading');
    }, 100);
}