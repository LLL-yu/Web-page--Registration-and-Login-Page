// 获取页面上的body元素、眼睛图标、光影效果元素和密码输入框元素。
const body = document.body
const eye = document.querySelector('.eye')
const light = document.querySelector('.light')
const pass = document.querySelector('#pass')


// 为body元素添加鼠标移动事件监听器，根据鼠标位置更新光影方向。
body.addEventListener('mousemove', function (e) {
    let rect = light.getBoundingClientRect()    //1
    let mouseX = rect.right + rect.width / 2    //2
    let mouseY = rect.top + rect.height / 2     //3 获取光影元素的位置和尺寸，计算鼠标相对于光影元素的中心坐标。
    let rad = Math.atan2(mouseX - e.pageX, mouseY - e.pageY)    //一
    let deg = (rad * (20 / Math.PI) * - 1) - 350                //二 计算鼠标位置与光影元素中心之间的辐射角和角度。
    body.style.setProperty('--deg', deg + 'deg')    //使用CSS自定义属性更新光影元素的旋转角度。
})

// 为眼睛图标添加点击事件监听器，切换密码的显示和隐藏。
eye.addEventListener('click', function (e) {
    e.preventDefault()  //在点击事件中，阻止默认行为。
    body.classList.toggle('show-pass')  //切换body类中的show-pass类，以改变页面和表单元素的样式。
    const isPass = pass.type === 'password'     //1
    pass.type = isPass ? 'text' : 'password'    //2 判断密码输入框当前的类型，如果是密码类型，则切换为文本类型，反之则切换回密码类型。
    eye.className = 'eye iconfont ' + (isPass ? 'icon-see' : 'icon-nosee')  //根据密码是否显示，更新眼睛图标的类名，以改变图标样式。
    pass.focus()    //使密码输入框获得焦点。
})