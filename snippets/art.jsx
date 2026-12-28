/** A drawing on its stage, in the look the page has now. `name` is a file of images/art without its look. */
export const Art = ({ name, alt }) => (
  <div className="pb-art not-prose">
    <img className="pb-light" noZoom src={`/images/art/${name}-light.svg`} alt={alt} />
    <img className="pb-dark" noZoom src={`/images/art/${name}-dark.svg`} alt={alt} />
  </div>
);
