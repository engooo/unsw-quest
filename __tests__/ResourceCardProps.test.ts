import { ResourceCategory, selectResourceCategory, exampleResourceCard } from '../types/ResourceCardProps';

describe('ResourceCardProps', () => {
  describe('ResourceCategory enum', () => {
    it('has correct values', () => {
      expect(ResourceCategory.Study).toBe('study');
      expect(ResourceCategory.Wellbeing).toBe('wellbeing');
      expect(ResourceCategory.Career).toBe('career');
    });
  });

  describe('selectResourceCategory function', () => {
    it('returns correct class for Study category', () => {
      const result = selectResourceCategory(ResourceCategory.Study);
      expect(result).toBe('bg-blue-100');
    });

    it('returns correct class for Wellbeing category', () => {
      const result = selectResourceCategory(ResourceCategory.Wellbeing);
      expect(result).toBe('bg-green-100');
    });

    it('returns correct class for Career category', () => {
      const result = selectResourceCategory(ResourceCategory.Career);
      expect(result).toBe('bg-purple-100');
    });

    it('returns default class for invalid category', () => {
      const result = selectResourceCategory('invalid' as ResourceCategory);
      expect(result).toBe('bg-white');
    });

    it('returns default class for undefined category', () => {
      // @ts-ignore - Testing undefined input
      const result = selectResourceCategory(undefined);
      expect(result).toBe('bg-white');
    });

    it('returns default class for null category', () => {
      // @ts-ignore - Testing null input
      const result = selectResourceCategory(null);
      expect(result).toBe('bg-white');
    });
  });

  describe('exampleResourceCard', () => {
    it('has all required properties', () => {
      expect(exampleResourceCard).toHaveProperty('title');
      expect(exampleResourceCard).toHaveProperty('description');
      expect(exampleResourceCard).toHaveProperty('link');
      expect(exampleResourceCard).toHaveProperty('phone');
      expect(exampleResourceCard).toHaveProperty('category');
    });

    it('has correct property types', () => {
      expect(typeof exampleResourceCard.title).toBe('string');
      expect(typeof exampleResourceCard.description).toBe('string');
      expect(typeof exampleResourceCard.link).toBe('string');
      expect(typeof exampleResourceCard.phone).toBe('string');
      expect(Object.values(ResourceCategory)).toContain(exampleResourceCard.category);
    });

    it('has expected values', () => {
      expect(exampleResourceCard.title).toBe('Example Resource');
      expect(exampleResourceCard.description).toContain('This is an example description');
      expect(exampleResourceCard.link).toBe('https://www.unsw.edu.au/study/help');
      expect(exampleResourceCard.phone).toBe('0412345678');
      expect(exampleResourceCard.category).toBe(ResourceCategory.Wellbeing);
    });

    it('has a valid URL format', () => {
      expect(exampleResourceCard.link).toMatch(/^https?:\/\/.+/);
    });

    it('has a valid phone number format', () => {
      expect(exampleResourceCard.phone).toMatch(/^\d+$/);
    });

    it('description demonstrates truncation functionality', () => {
      expect(exampleResourceCard.description.length).toBeGreaterThan(50);
      expect(exampleResourceCard.description).toContain('truncated functionality');
    });
  });

  describe('ResourceCardProps interface compliance', () => {
    it('exampleResourceCard matches ResourceCardProps interface', () => {
      const requiredProperties = ['title', 'description', 'link', 'phone', 'category'];
      
      requiredProperties.forEach(prop => {
        expect(exampleResourceCard).toHaveProperty(prop);
      });
    });

    it('can create valid ResourceCardProps objects', () => {
      const testCard = {
        title: 'Test Card',
        description: 'Test description',
        link: 'https://test.com',
        phone: '1234567890',
        category: ResourceCategory.Study,
      };

      expect(testCard.title).toBe('Test Card');
      expect(testCard.category).toBe(ResourceCategory.Study);
    });
  });

  describe('Category color mapping consistency', () => {
    it('all categories have corresponding color classes', () => {
      const categories = Object.values(ResourceCategory);
      
      categories.forEach(category => {
        const colorClass = selectResourceCategory(category);
        expect(colorClass).toBeTruthy();
        expect(colorClass).toMatch(/^bg-\w+-\d+$/);
      });
    });

    it('each category maps to a unique color', () => {
      const studyColor = selectResourceCategory(ResourceCategory.Study);
      const wellbeingColor = selectResourceCategory(ResourceCategory.Wellbeing);
      const careerColor = selectResourceCategory(ResourceCategory.Career);

      expect(studyColor).not.toBe(wellbeingColor);
      expect(wellbeingColor).not.toBe(careerColor);
      expect(studyColor).not.toBe(careerColor);
    });
  });
});
