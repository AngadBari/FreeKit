import React, { useState } from "react";
import FilterButton from "../../button/FilterButton.jsx";
import Card from "../../Card/Card.jsx";

import { filters } from "../../../data/filters";
import StarCard from "../../Card/StartCard.jsx";
import { Icons } from "../../../data/DataRoom/Icon.js";
import { Illustrations } from "../../../data/DataRoom/Illustrations.js";
import { Videos } from "../../../data/DataRoom/Video.js";
import { Backgrounds } from "../../../data/DataRoom/Background.js";
import { Typography } from "../../../data/DataRoom/Typography.js";
import { Components } from "../../../data/DataRoom/Components.js";
import { DAssets } from "../../../data/DataRoom/3dAssets.js";
import { Tools } from "../../../data/DataRoom/Tools.js";
import { Colors } from "../../../data/DataRoom/Colors.js";
import { Libraries } from "../../../data/DataRoom/Libraries.js";
import { Photos } from "../../../data/DataRoom/Photos.js";
import { Blogs } from "../../../data/DataRoom/Blogs.js";
import { MockUpRecord } from "../../../data/DataRoom/MockUp.js";
import SearchBar from "../Bar/SearchBar.jsx";
import NotFound from "../NotFound.jsx";
const Category = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [search, setSearch] = useState("");
  const allData = [
    ...MockUpRecord,
    ...Icons,
    ...Illustrations,
    ...Videos,
    ...Backgrounds,
    ...Typography,
    ...Components,
    ...DAssets,
    ...Tools,
    ...Colors,
    ...Libraries,
    ...Photos,
    ...Blogs,
  ];
  const handleFilterButtonClick = (item) => {
    setSelectedFilter(item);
  };

  const filteredData = allData
    .filter((item) =>
      selectedFilter === "All"
        ? true
        : item?.category?.trim() === selectedFilter,
    )
    .filter((item) => item?.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div id="category" className="min-h-screen text-white py-20 relative z-10">
      <div
        className=" view flex justify-center gap-4 flex-wrap m-8 sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 "
      >
        {filters.map((item, idx) => (
          <FilterButton
            key={idx}
            label={item.name}
            icon={item.icon}
            isActive={selectedFilter === item.name}
            onClick={() => handleFilterButtonClick(item.name)}
          />
        ))}
      </div>

      <hr className="mt-10" />
      <div className="m-5">
        <SearchBar search={search} setSearch={setSearch} />
        <NotFound data={filteredData} />
      </div>

      <div className="mt-10 px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {filteredData.map((item) => {
          const uniqueKey = `${item.category}-${item.id}`;
          // ⭐ Card
          if (item.featured) {
            return (
              <StarCard
                key={uniqueKey}
                name={item.name}
                imgLink={item.imgLink}
                pageLink={item.pageLink}
              />
            );
          }

          // normal card
          return (
            <Card
              key={uniqueKey}
              name={item.name}
              imgLink={item.imgLink}
              pageLink={item.pageLink}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Category;
