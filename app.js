
// draggable elements 
const draggableAbout = document.getElementById('draggableAbout');
const draggableSkills = document.getElementById('draggableSkills');
const draggableExperience = document.getElementById('draggableExperience');
const draggableProjects = document.getElementById('draggableProjects');
const draggableContact = document.getElementById('draggableContact');

// make div draggable
function draggableDiv(divName) {

    divName.addEventListener('mousedown', (e) => {

        e.preventDefault();

        // get parent container
        const parent = divName.parentElement;

        // calculate initial positions
        const divRect = divName.getBoundingClientRect();

        const offsetX = e.clientX - divRect.left;
        const offsetY = e.clientY - divRect.top;

        // track mouse movement
        function mouseMoveHandler(e) {

            // updated parent boundaries
            const parentRect = parent.getBoundingClientRect();

            // calculate new position relative to parent
            let newLeft = e.clientX - parentRect.left - offsetX;
            let newTop = e.clientY - parentRect.top - offsetY;

            // restrict horz movement
            newLeft = Math.max(
                0,
                Math.min(
                    newLeft,
                    parent.clientWidth - divName.offsetWidth
                )
            );

            // Restrict vert movement
            newTop = Math.max(
                0,
                Math.min(
                    newTop,
                    parent.clientHeight - divName.offsetHeight
                )
            );

            // apply new position
            divName.style.position = 'absolute';
            divName.style.transform = 'none';
            divName.style.left = `${newLeft}px`;
            divName.style.top = `${newTop}px`;
        }

        // stop dragging
        function mouseUpHandler() {

            document.removeEventListener('mousemove', mouseMoveHandler);
            document.removeEventListener('mouseup', mouseUpHandler);

        }

        // event listeners
        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);

    });

}

// toggle div visibility
function toggleDiv(divName) {

    // find current div display settings
    const displaySetting = window.getComputedStyle(divName).display;

    // make div appear or dissapear
    if (displaySetting === 'block') {

        divName.style.display = 'none';
        divName.style.right = '0';

    } else {

        divName.style.display = 'block';

    }

}

// reset right style
function toggleRight(divName) {

    divName.style.right = 'auto';

}

// declare draggable elements
draggableDiv(draggableAbout);
draggableDiv(draggableSkills);
draggableDiv(draggableExperience);
draggableDiv(draggableProjects);
draggableDiv(draggableContact);
