import { dynamo } from "../config/dynamo";
import { Food } from "../models/food";


// Read table name from env 
const TABLE = process.env.DYNAMO_TABLE_FOOD!;

// export Read - get all food
// Fetch all foods from DynamoDB
// Return them as array of Food
export const getAllFoods = async (): Promise<Food[]> => {
  const result = await dynamo.scan({
    TableName: TABLE,
  }).promise();

  return result.Items as Food[];
};

// Update food item
export const updateFood = async (
  foodId: string,

  // Only allow update on some partial field
  updates: Partial<Food>
) => {

  // DynamoDB does not allow empty Updates
  const updateExpression = [];
  const expressionValues: any = {};

  if (updates.calories !== undefined) {
    updateExpression.push("calories = :c");
    expressionValues[":c"] = updates.calories;
  }
  if (updates.protein !== undefined) {
    updateExpression.push("protein = :p");
    expressionValues[":p"] = updates.protein;
  }
  if (updates.carbs !== undefined) {
    updateExpression.push("carbs = :cb");
    expressionValues[":cb"] = updates.carbs;
  }
  if (updates.fat !== undefined) {
    updateExpression.push("fat = :f");
    expressionValues[":f"] = updates.fat;
  }

  await dynamo.update({
    TableName: TABLE,
    Key: { foodId },
    UpdateExpression: "SET " + updateExpression.join(", "),
    ExpressionAttributeValues: expressionValues,
  }).promise();
};

// Delete calories
export const deleteFood = async (foodId: string) => {
  await dynamo.delete({
    TableName: TABLE,
    Key: { foodId },
  }).promise();
};
