import { Button } from "@/components/ui/button";
import { Newspaper, TrendingUp, Trophy, Sparkles, Microscope, Heart } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "general", label: "All News", icon: Newspaper },
  { id: "business", label: "Business", icon: TrendingUp },
  { id: "sports", label: "Sports", icon: Trophy },
  { id: "entertainment", label: "Entertainment", icon: Sparkles },
  { id: "science", label: "Science", icon: Microscope },
  { id: "health", label: "Health", icon: Heart },
];

export const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;
        
        return (
          <Button
            key={category.id}
            variant={isSelected ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category.id)}
            className="transition-all duration-300"
          >
            <Icon className="mr-2 h-4 w-4" />
            {category.label}
          </Button>
        );
      })}
    </div>
  );
};
