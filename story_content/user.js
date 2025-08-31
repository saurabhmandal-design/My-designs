window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  // Get Storyline player
var player = GetPlayer();

// Get the text the learner typed
var text = player.GetVar("UserEntry") || "";

// Split text into words
var words = text.trim().split(/\s+/);

// Count words
var wordCount = (text.trim() === "") ? 0 : words.length;

// Send word count back to Storyline
player.SetVar("WordCount", wordCount);

}

};
