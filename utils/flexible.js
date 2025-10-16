(
    function flexible() {
        let docEl = document.documentElement;
        let dpr = window.devicePixelRatio || 1;
        // 设置 data-dpr 属性
        docEl.setAttribute('data-dpr', dpr);

        function setBodyFontSize() {
            if (document.body) {
                document.body.style.fontSize = 12 * dpr + 'px'
            } else {
                document.addEventListener('DOMContentLoaded', setBodyFontSize)
            }
        }
        setBodyFontSize()
        function setRemUnit() {
            let rem = docEl.clientWidth / 10;
            docEl.style.fontSize = rem + 'px'
        }
        setRemUnit();
        window.addEventListener('resize', setRemUnit);
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) {
                setRemUnit();
            }
        })
        if (dpr >= 2) {
            let fakeBody = document.createElement('body');
            let testEl = document.createElement('div');
            testEl.style.border = '.5px solid transparent';
            fakeBody.appendChild(testEl);
            docEl.appendChild(fakeBody);
            if (testEl.offsetHeight === 1) {
                docEl.classList.add('hairlines');
            }
            docEl.removeChild(fakeBody);
        }
    }
)(window, document)