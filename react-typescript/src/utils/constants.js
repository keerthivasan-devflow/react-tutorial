export const colleges = [
  {
    id: 1,
    name: "IIT Madras",
    location: "Bangalore",
    course: "Computer Science",
  },
  {
    id: 2,
    name: "Anna University",
    location: "Chennai",
    course: "Information Technology",
  },
  {
    id: 3,
    name: "VIT University",
    location: "Vellore",
    course: "Computer Science",
  },
];

export let ClickHandler = (e, id) => {
  console.log("Button Clicked!");
  console.log(e);
  console.log(id);
};
