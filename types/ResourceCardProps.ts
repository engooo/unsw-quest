// Object for Resource Card's Data

// Category for card color theme
export enum ResourceCategory {
  Study = 'study',
  Wellbeing = 'wellbeing',
  Career = 'career',
}

export interface ResourceCardProps {
  title: string;
  description: string;
  link: string;
  phone: string;
  category: ResourceCategory;
}

// Example Resource Card
export const exampleResourceCard: ResourceCardProps = {
  title: 'Example Resource',
  description:
    'This is an example description that I am intentionally dragging out to demonstrate the truncated functionality we have for long desriptions',
  link: 'https://www.unsw.edu.au/study/help',
  phone: '0412345678',
  category: ResourceCategory.Wellbeing,
};

export const selectResourceCategory = (category: ResourceCategory) => {
  //TODO: ADD OTHER CATEGORIES AND A BACKROUNG COLOR FOR THEM
  switch (category) {
    case ResourceCategory.Study:
      return 'bg-blue-100';
    case ResourceCategory.Wellbeing:
      return 'bg-green-100';
    case ResourceCategory.Career:
      return 'bg-purple-100';
    default:
      return 'bg-white';
  }
};
