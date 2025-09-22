// GOOD PRACTICE: add "type" to this import
import { FC, PropsWithChildren, type ReactNode } from "react";

// THIS ALSO WORKS
/* interface CourseGoalsProps {
  title: string;
  description: string;
} */

// ALTERNATIVE APPROACH FOR CHILDREN
/* 
type CourseGoalsProps = {
    title: string;
    children: ReactNode;
  }; 
  */
type CourseGoalsProps = PropsWithChildren<{
  id: number;
  title: string;
  onDelete: (id: number) => void;
}>;

// APPROACH #1
/* 
   const CourseGoal = ({title, children}: CourseGoalsProps) => {
    return (
        <article>
          <div>
            <h2>{title}</h2>
            <p>{children}</p>
            <button>Delete</button>
          </div>
        </article>
      );
  }

  export default CourseGoal */

// APPROACH #2
/*  
 const CourseGoal : FC<CourseGoalsProps> = ({title, children}: CourseGoalsProps) => {
    return (
        <article>
          <div>
            <h2>{title}</h2>
            <p>{children}</p>
            <button>Delete</button>
          </div>
        </article>
      );
  }

  export default CourseGoal */

export default function CourseGoal({
  // YOU CAN BE MORE EXPLICIT LIKE THIS
  //   title: title,
  //description: description,
  id,
  title,
  children,
  onDelete,
}: CourseGoalsProps) {
  return (
    <article>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </article>
  );
}
