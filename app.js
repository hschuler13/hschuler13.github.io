//TODO: fix divs so they stay bounded within the frame
// https://css-tricks.com/forums/topic/horizontal-centering-of-an-absolute-element/
const draggable = document.getElementById('draggable');
const draggableAbout = document.getElementById('draggableAbout');
const draggableEducation = document.getElementById('draggableEducation');
const draggableSkills = document.getElementById('draggableSkills');
const draggableExperience = document.getElementById('draggableExperience');
const draggableExtracurriculars = document.getElementById('draggableExtracurriculars');
const draggableProjects = document.getElementById('draggableProjects');
const draggableContact = document.getElementById('draggableContact');

var parentClass = document.querySelector('.parent');
var parentRect = parentClass.getBoundingClientRect();
var toggleDivClass = document.querySelector('.toggleDiv');
var toggleDivRect = toggleDivClass.getBoundingClientRect();
var dragging = false;

let offsetX, offsetY;

function moveStart(e)
	{
		e.preventDefault();
		dragging = true;
	}

function moveEnd(e)
	{
		e.preventDefault();
		dragging = false;
	}

function moving(e)
	{
		e.preventDefault();
		if( dragging )
		{
			if( (e.clientX >= parentRect.left && (e.clientX+toggleDivRect.width <= parentRect.right)) &&
			  	(e.clientY >= parentRect.top && (e.clientY+toggleDivRect.height <= parentRect.bottom))  
			  ){
        //add toggleDivRect.width toggleDivRect.height accoints for
			    toggleDivClass.style.left = `${e.clientX}px`;
			    toggleDivClass.style.top = `${e.clientY}px`;
			}
      else{
        //if mouse went out of bounds in Horizontal dir.
        if(e.clientX+toggleDivRect.width >= parentRect.right){
           toggleDivClass.style.left = `${parentRect.right-toggleDivRect.width}px`;
        }
        //if mouse went out of bounds in Vertical dir.
        if(e.clientY+toggleDivRect.height >= parentRect.bottom){
           toggleDivClass.style.top = `${parentRect.bottom-toggleDivRect.height}px`;
        }
      }
      
		}			
 
	}
	document.addEventListener('mousedown', moveStart);
	document.addEventListener('mousemove', moving);
	document.addEventListener('mouseup', moveEnd);

function draggableDiv(divName){
divName.addEventListener('mousedown', (e) => {
    offsetX = e.clientX - divName.getBoundingClientRect().left;
    offsetY = e.clientY - divName.getBoundingClientRect().top;

    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
});

function mouseMoveHandler(e) {
    divName.style.transform = 'none';
    divName.style.left = `${e.clientX - offsetX}px`;
    divName.style.top = `${e.clientY - offsetY}px`;
    divName.style.position = 'absolute';
}

function mouseUpHandler() {
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);
}
}

function toggleDiv(divName){

    // get display property of the target div
    var displaySetting = divName.style.display;

    // toggle the display settings 
    if (displaySetting == 'block') {
      divName.style.display = 'none';
      divName.style.right = 0;
    }
    else {
      divName.style.display = 'block';
      
    }
}

function toggleRight(divName){
    divName.style.right = 'auto';
}

//draggableDiv(draggable)
draggableDiv(draggableAbout)
draggableDiv(draggableEducation)
draggableDiv(draggableSkills)
draggableDiv(draggableExperience)
draggableDiv(draggableExtracurriculars)
draggableDiv(draggableProjects)
draggableDiv(draggableContact)

//Projects - remember to add project links