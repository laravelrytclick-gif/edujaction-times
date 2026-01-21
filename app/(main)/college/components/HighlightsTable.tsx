import React from 'react';

interface HighlightItem {
  parameter: string;
  value: string;
  isLink?: boolean;
  links?: Array<{
    text: string;
    href: string;
  }>;
}

interface HighlightsTableProps {
  title?: string;
  highlights: HighlightItem[];
}

const HighlightsTable: React.FC<HighlightsTableProps> = ({
  title = "IIMA Highlights",
  highlights,
}) => {
  const renderValue = (item: HighlightItem) => {
    if (item.isLink && item.links) {
      return (
        <span>
          {item.links.map((link, index) => (
            <React.Fragment key={index}>
              <a
                href={link.href}
                className="text-primary hover:underline"
              >
                {link.text}
              </a>
              {index < item.links!.length - 1 && ", "}
            </React.Fragment>
          ))}
          {item.value.includes("+") && ` ${item.value.split("+")[1]}`}
        </span>
      );
    }
    return item.value;
  };

  return (
    <div className="bg-card rounded-xl p-4 sm:p-6 border border-card shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
        {title}
      </h2>

      {/* Mobile Card Layout */}
      <div className="block md:hidden space-y-3">
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="bg-background rounded-lg p-4 border border-card"
          >
            <div className="font-medium text-foreground text-sm mb-2">
              {item.parameter}
            </div>
            <div className="text-foreground">
              {renderValue(item)}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table Layout */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th className="px-4 sm:px-6 py-3 text-left font-semibold rounded-tl-lg text-sm">
                Parameter
              </th>
              <th className="px-4 sm:px-6 py-3 text-left font-semibold rounded-tr-lg text-sm">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {highlights.map((item, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-background" : "bg-card"}
              >
                <td className="px-4 sm:px-6 py-4 font-medium text-foreground text-sm">
                  {item.parameter}
                </td>
                <td className="px-4 sm:px-6 py-4 text-foreground text-sm">
                  {renderValue(item)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HighlightsTable;
