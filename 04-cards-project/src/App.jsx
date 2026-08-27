import React from 'react';
import Card from './components/Card';

const App = () => {
  const jobOpenings = [
    {
      companyName: "Amazon",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png",
      datePosted: "5 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India"
    },
    {
      companyName: "Meta",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
      datePosted: "2 days ago",
      post: "Senior Software Engineer, Backend",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Bangalore, India"
    },
    {
      companyName: "Apple",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      datePosted: "1 week ago",
      post: "iOS Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$85/hr",
      location: "Hyderabad, India"
    },
    {
      companyName: "Netflix",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      datePosted: "3 days ago",
      post: "Senior Data Engineer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$110/hr",
      location: "Remote"
    },
    {
      companyName: "Google",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      datePosted: "6 hours ago",
      post: "Software Engineer, Search Infra",
      tag1: "Full Time",
      tag2: "Entry Level",
      pay: "$78/hr",
      location: "Gurugram, India"
    },
    {
      companyName: "Microsoft",
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
      datePosted: "4 days ago",
      post: "Principal Software Engineer, Azure",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Noida, India"
    }
  ];

  console.log(jobOpenings);

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              company={elem.companyName}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              brandLogo={elem.brandLogo}
              pay={elem.pay}
              tag2={elem.tag2}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;