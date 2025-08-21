import { useNavigate } from "react-router-dom";
import { Button } from "../components/button";

export const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="flex justify-center">
      <div className="pt-8 max-w-screen-lg">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex justify-center">
            <img src={"./chessBoard.jpg"} className="max-w-96" />
          </div>
          <div className="pt-10">
            <div className="flex justify-center">
              <h1 className="text-4xl font-bold text-white text-center">
                Play chess online on the 2nd best site
              </h1>
            </div>

            <div className="mt-4 flex justify-center ">
              <Button
                onClick={() => {
                  navigate("/game");
                }}>
                Play online
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
