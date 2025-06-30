// Object for Resource Card's Data

// Category for card color theme
export enum ResourceCategory {
  Study = 'study',
  Wellbeing = 'wellbeing',
  // TODO: ADD MORE RESOUCE CATEGORIES
}

export interface ResourceCardProps {
  title: string;
  description: string;
  link: string;
  phone: string;
  category: ResourceCategory;
}

export const selectResourceCategory = (category: ResourceCategory) => {
  //TODO: ADD OTHER CATEGORIES AND A BACKROUNG COLOR FOR THEM
  switch (category) {
    case ResourceCategory.Study:
      return 'bg-blue-100';
    case ResourceCategory.Wellbeing:
      return 'bg-green-100';
    default:
      return 'bg-white';
  }
}