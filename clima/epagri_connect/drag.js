//=============== DRAGDROP (fotos,etc)
var X_=-1;var Y_=-1;var X1_=-1;var Y1_=-1;var X2_=-1;var Y2_=-1;
function Browser() {

    var ua, s, i;

    this.isIE = false;
    this.isNS = false;
    this.version = null;

    ua = navigator.userAgent;

    s = "MSIE";
    if ((i = ua.indexOf(s)) >= 0) {
        this.isIE = true;
        this.version = parseFloat(ua.substr(i + s.length));
        return;
    }

    s = "Netscape6/";
    if ((i = ua.indexOf(s)) >= 0) {
        this.isNS = true;
        this.version = parseFloat(ua.substr(i + s.length));
        return;
    }

    // Treat any other "Gecko" browser as NS 6.1.

    s = "Gecko";
    if ((i = ua.indexOf(s)) >= 0) {
        this.isNS = true;
        this.version = 6.1;
        return;
    }
}

var browser = new Browser();

// Global object to hold drag information.

var dragObj = new Object();
dragObj.zIndex = 4500;
var ID__='';


function dragStart(event, id) {
    ID__=id;
    var el;


    // If an element id was given, find it. Otherwise use the element being
    // clicked on.

    if (id)
        dragObj.elNode = document.getElementById(id);
    else {
        if (browser.isIE)
            dragObj.elNode = window.event.srcElement;
        if (browser.isNS)
            dragObj.elNode = event.target;

        // If this is a text node, use its parent element.

        if (dragObj.elNode.nodeType == 3)
            dragObj.elNode = dragObj.elNode.parentNode;
    }

    // Get cursor position with respect to the page.

    if (browser.isIE) {
        X_ = window.event.clientX + document.documentElement.scrollLeft
            + document.body.scrollLeft;
        Y_ = window.event.clientY + document.documentElement.scrollTop
            + document.body.scrollTop;
    }
    if (browser.isNS) {
        X_ = event.clientX + window.scrollX;  X1_ = event.clientX; X2_= window.scrollX;
        Y_ = event.clientY + window.scrollY;  Y1_ = event.clientY; Y2_= window.scrollY;
    }

    // Save starting positions of cursor and element.

    dragObj.cursorStartX = X_;
    dragObj.cursorStartY = Y_;
    dragObj.elStartLeft = parseInt(dragObj.elNode.style.left, 10);
    dragObj.elStartTop = parseInt(dragObj.elNode.style.top, 10);

    if (isNaN(dragObj.elStartLeft)) dragObj.elStartLeft = 0.5*parseInt(w)-400;
    if (isNaN(dragObj.elStartTop)) dragObj.elStartTop = 0;

    // Update element's z-index.

    dragObj.elNode.style.zIndex = ++dragObj.zIndex;

    // Capture mousemove and mouseup events on the page.

    if (browser.isIE) {
        document.attachEvent("onmousemove", dragGo);
        document.attachEvent("onmouseup", dragStop);
        window.event.cancelBubble = true;
        window.event.returnValue = false;
    }
    if (browser.isNS) {
        document.addEventListener("mousemove", dragGo, true);
        document.addEventListener("mouseup", dragStop, true);
        event.preventDefault();
    }
}


function dragGo(event) {


    // Get cursor position with respect to the page.

    if (browser.isIE) {
        X_ = window.event.clientX + document.documentElement.scrollLeft + document.body.scrollLeft;
        Y_ = window.event.clientY + document.documentElement.scrollTop  + document.body.scrollTop;
    }
    if (browser.isNS) {
        X_ = event.clientX + window.scrollX;
        Y_ = event.clientY + window.scrollY;
    }

    // Move drag element by the same amount the cursor has moved.

    


  if((Y_>30)&&(Y_<screen.height-185)){  
      
    dragObj.elNode.style.left = (dragObj.elStartLeft + X_ - dragObj.cursorStartX) + "px";
    dragObj.elNode.style.top = (dragObj.elStartTop + Y_ - dragObj.cursorStartY) + "px";

    if (browser.isIE) {
        window.event.cancelBubble = true;
        window.event.returnValue = false;
    }
    if (browser.isNS)
        event.preventDefault();
    
  }       
}

function dragStop(event) {

    // Stop capturing mousemove and mouseup events.

    if (browser.isIE) {
        document.detachEvent("onmousemove", dragGo);
        document.detachEvent("onmouseup", dragStop);
    }
    if (browser.isNS) {
        document.removeEventListener("mousemove", dragGo, true);
        document.removeEventListener("mouseup", dragStop, true);
    }

    if(ID__=='photo'){try{le_=document.getElementById('photo').style.left;to_=document.getElementById('photo').style.top;}catch(e){} }   
    if(ID__=='produ2_'){try{le_=document.getElementById('produ2_').style.left;to_=document.getElementById('produ2_').style.top;}catch(e){}}
    if(ID__=='idClimo'){try{le_=document.getElementById('idClimo').style.left;to_=document.getElementById('idClimo').style.top;}catch(e){}}
    
    
}




//========================================// JavaScript Document