import type { ComponentProps } from "react";

// 표는 좁은 화면에서 표 안에서만 가로로 스크롤한다. 표는 구조상 구분선을 쓴다.
const PostTable = (props: ComponentProps<"table">) => (
  <div className="mt-8 overflow-x-auto rounded-lg bg-card text-card-foreground shadow-raised">
    <table
      className="w-full border-collapse text-left text-small [&_tbody_tr:last-child_td]:border-0"
      {...props}
    />
  </div>
);

export default PostTable;
