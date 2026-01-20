from pydantic_ai.models.openai import OpenAIModel
from pydantic_ai import Agent
import inspect

print("OpenAIModel init signature:")
print(inspect.signature(OpenAIModel.__init__))

print("\nAgent init signature:")
print(inspect.signature(Agent.__init__))
