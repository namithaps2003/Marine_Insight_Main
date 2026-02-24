# import os
# from google import genai  # Modern 2026 SDK
# from langchain_chroma import Chroma
# from langchain_huggingface import HuggingFaceEmbeddings

# # 1. Setup Gemini (Global Initialization)
# API_KEY = "AIzaSyD3z8EEqYI-CPzzHDTrgbZWrXoddqSM2m4" 

# # Initialize the new Client
# client = genai.Client(api_key=API_KEY)

# # 2. Setup Vector DB
# current_dir = os.path.dirname(os.path.abspath(__file__))
# DB_PATH = os.path.join(current_dir, "marine_brain_new")

# # Initialize Embeddings
# embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

# # We use the existing vector_db connection
# vector_db = Chroma(
#     persist_directory=DB_PATH, 
#     embedding_function=embeddings, 
#     collection_name="langchain"
# )

# def generate_scientific_report(metrics):
#     """
#     Generates a RAG-based scientific report using retrieved context.
#     """
#     if not metrics:
#         return "No metrics provided for report generation."

#     # 1. Retrieve context based on detected metrics
#     dom_shape = metrics.get('dominant_shape', 'Unknown')
#     dom_size = metrics.get('dominant_size_bin', 'Unknown')
#     hs_score = metrics.get('Hs', metrics.get('aggregated_hazard_score', 0))

#     query = f"Physical toxicity of {dom_shape} and {dom_size} microplastics"
    
#     try:
#         # Search the database for relevant research chunks
#         docs = vector_db.similarity_search(query, k=6)
#         context = "\n\n".join([d.page_content for d in docs])
#     except Exception as e:
#         context = "Search failed. No specific scientific context retrieved."

#     # 2. Construct the Scientific Prompt
#     prompt = f"""
#     You are "MarineInsight," an evidence-first AI ecotoxicologist. 
#     Your goal is to provide a technical analysis of microplastic hazards.

#     STRICT REPORTING RULES:
#     - Use ONLY the provided RESEARCH CONTEXT.
#     - If information is not in context, state: "No specific scientific context retrieved."
#     - Be as detailed and technical as possible.
#     - "Summarize the findings into a cohesive narrative without mentioning specific author names or years.".

#     MANDATORY DISCLOSURE (Section VI): 
#     "This hazard model evaluates physical dimensions only (size and morphology) and does not incorporate polymer chemistry or environmental contaminant load."

#     METRICS DATA:
#     - Aggregated Hazard Score (Hs): {hs_score}
#     - Dominant Morphology: {dom_shape}
#     - Dominant Size Class: {dom_size}
    
#     RESEARCH CONTEXT:
#     {context}

#     OUTPUT STRUCTURE:
#     I. Executive Summary
#     II. Morphological Toxicity Analysis
#     III. Size-Class Implications
#     IV. Trophic Transfer Risk
#     V. Human Health Exposure
#     VI. Scientific Disclosure (MANDATORY TEXT)
#     VII. References
#     """

#     # 3. Call Gemini with YOUR verified models
#     try:
#         # Using gemini-2.5-flash as it is confirmed available in your list
#         response = client.models.generate_content(
#             model='gemini-2.5-flash', 
#             contents=prompt
#         )
#         return response.text
#     except Exception as e:
#         # Fallback to the latest alias if the specific ID fails
#         try:
#             response = client.models.generate_content(
#                 model='gemini-pro-latest', 
#                 contents=prompt
#             )
#             return response.text
#         except Exception as e2:
#             return f"Error generating report: {str(e2)}"

#imp
import os
from google import genai  # Modern 2026 SDK
from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings

# 1. Setup Gemini (Global Initialization)
API_KEY = "AIzaSyD3z8EEqYI-CPzzHDTrgbZWrXoddqSM2m4" 

# Initialize the new Client
client = genai.Client(api_key=API_KEY)

# 2. Setup Vector DB
current_dir = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(current_dir, "marine_brain_new")

# Initialize Embeddings
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

# We use the existing vector_db connection
vector_db = Chroma(
    persist_directory=DB_PATH, 
    embedding_function=embeddings, 
    collection_name="langchain"
)

def generate_scientific_report(metrics):
    """
    Generates a RAG-based scientific report using retrieved context.
    """
    if not metrics:
        return "No metrics provided for report generation."

    # 1. Retrieve context based on detected metrics
    dom_shape = metrics.get('dominant_shape', 'Unknown')
    dom_size = metrics.get('dominant_size_bin', 'Unknown')
    hs_score = metrics.get('Hs', metrics.get('aggregated_hazard_score', 0))

    query = f"Physical toxicity of {dom_shape} and {dom_size} microplastics"
    
    try:
        # Search the database for relevant research chunks
        docs = vector_db.similarity_search(query, k=6)
        context = "\n\n".join([d.page_content for d in docs])
    except Exception as e:
        context = "Search failed. No specific scientific context retrieved."

    # 2. Construct the Scientific Prompt (REFINED FOR HEADING -> NEW LINE -> PARAGRAPH)
    prompt = f"""
    You are "MarineInsight," an evidence-first AI ecotoxicologist. 
    Your goal is to provide a technical analysis of microplastic hazards.

    STRICT REPORTING RULES:
    - Use ONLY the provided RESEARCH CONTEXT.
    - If information is not in context, state: "No specific scientific context retrieved."
    - Be as detailed and technical as possible.
    - Do NOT use bullet points or list items.
    - Do NOT mention specific author names or years in the narrative text.

    FORMATTING RULES:
    - Each section MUST start with a Bold Heading (e.g., **I. Executive Summary**).
    - The analysis paragraph MUST start on the very next line immediately following the heading.
    - Each section must be a single, well-developed paragraph of at least 4-5 sentences.

    METRICS DATA:
    - Aggregated Hazard Score (Hs): {hs_score}
    - Dominant Morphology: {dom_shape}
    - Dominant Size Class: {dom_size}
    
    RESEARCH CONTEXT:
    {context}

    OUTPUT STRUCTURE:
    **I. Executive Summary**
    (Technical paragraph here)

    **II. Morphological Toxicity Analysis**
    (Technical paragraph here)

    **III. Size-Class Implications**
    (Technical paragraph here)

    **IV. Trophic Transfer Risk**
    (Technical paragraph here)

    **V. Human Health Exposure**
    (Technical paragraph here)

    **VI. Scientific Disclosure**
    "This hazard model evaluates physical dimensions only (size and morphology) and does not incorporate polymer chemistry or environmental contaminant load."

    **VII. References**
    (List of research papers found in context)
    """

    # 3. Call Gemini with YOUR verified models
    try:
        # Using gemini-2.5-flash as it is confirmed available in your list
        response = client.models.generate_content(
            model='gemini-2.5-flash', 
            contents=prompt
        )
        return response.text
    except Exception as e:
        # Fallback to the latest alias if the specific ID fails
        try:
            response = client.models.generate_content(
                model='gemini-pro-latest', 
                contents=prompt
            )
            return response.text
        except Exception as e2:
            return f"Error generating report: {str(e2)}"
        













# import os
# from google import genai  
# from langchain_chroma import Chroma
# from langchain_huggingface import HuggingFaceEmbeddings

# # 1. Setup Gemini (Global Initialization)
# API_KEY = "AIzaSyD3z8EEqYI-CPzzHDTrgbZWrXoddqSM2m4"

# # Initialize the new Client
# client = genai.Client(api_key=API_KEY)

# # 2. Setup Vector DB
# current_dir = os.path.dirname(os.path.abspath(__file__))
# DB_PATH = os.path.join(current_dir, "marine_brain_new")

# # Initialize Embeddings
# embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

# # We use the existing vector_db connection
# vector_db = Chroma(
#     persist_directory=DB_PATH, 
#     embedding_function=embeddings, 
#     collection_name="langchain"
# )

# def generate_scientific_report(metrics):
#     """
#     Generates a RAG-based scientific report using retrieved context.
#     """
#     if not metrics:
#         return "No metrics provided for report generation."

#     # 1. Retrieve context based on detected metrics
#     dom_shape = metrics.get('dominant_shape', 'Unknown')
#     dom_size = metrics.get('dominant_size_bin', 'Unknown')
#     hs_score = metrics.get('Hs', metrics.get('aggregated_hazard_score', 0))

#     query = f"Physical toxicity of {dom_shape} and {dom_size} microplastics"
    
#     try:
#         # Search the database for relevant research chunks
#         docs = vector_db.similarity_search(query, k=6)
#         context = "\n\n".join([d.page_content for d in docs])
#     except Exception as e:
#         context = "Search failed. No specific scientific context retrieved."

#     # 2. Construct the Scientific Prompt (Adjusted for Narrative Paragraphs)
#     prompt = f"""
#     You are "MarineInsight," an evidence-first AI ecotoxicologist. 
#     Your goal is to provide a technical analysis of microplastic hazards.

#     STRICT REPORTING RULES:
#     - Use ONLY the provided RESEARCH CONTEXT.
#     - If information is not in context, state: "No specific scientific context retrieved."
#     - Be as detailed and technical as possible.
#     - WRITING STYLE: Summarize the findings into a cohesive paragraph-based narrative. 
#     - Do NOT use section headers (like I, II, III), bullet points, or Roman numerals. 
#     - Ensure natural transitions between morphological analysis, size implications, and trophic risks.

#     MANDATORY DISCLOSURE: 
#     "This hazard model evaluates physical dimensions only (size and morphology) and does not incorporate polymer chemistry or environmental contaminant load."

#     METRICS DATA:
#     - Aggregated Hazard Score (Hs): {hs_score}
#     - Dominant Morphology: {dom_shape}
#     - Dominant Size Class: {dom_size}
    
#     RESEARCH CONTEXT:
#     {context}
#     """

#     # 3. Call Gemini with YOUR verified models
#     try:
#         # Using gemini-2.5-flash as it is confirmed available in your list
#         response = client.models.generate_content(
#             model='gemini-2.5-flash', 
#             contents=prompt
#         )
#         return response.text
#     except Exception as e:
#         # Fallback to the latest alias if the specific ID fails
#         try:
#             response = client.models.generate_content(
#                 model='gemini-pro-latest', 
#                 contents=prompt
#             )
#             return response.text
#         except Exception as e2:
#             return f"Error generating report: {str(e2)}"
# import os
# from google import genai  # Modern 2026 SDK
# from langchain_chroma import Chroma
# from langchain_huggingface import HuggingFaceEmbeddings

# # 1. Setup Gemini (Global Initialization)
# API_KEY = "AIzaSyD3z8EEqYI-CPzzHDTrgbZWrXoddqSM2m4" 

# # Initialize the new Client
# client = genai.Client(api_key=API_KEY)

# # 2. Setup Vector DB
# current_dir = os.path.dirname(os.path.abspath(__file__))
# DB_PATH = os.path.join(current_dir, "marine_brain_new")

# # Initialize Embeddings
# embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

# # We use the existing vector_db connection
# vector_db = Chroma(
#     persist_directory=DB_PATH, 
#     embedding_function=embeddings, 
#     collection_name="langchain"
# )

# def generate_scientific_report(metrics):
#     """
#     Generates a RAG-based scientific report using retrieved context.
#     """
#     if not metrics:
#         return "No metrics provided for report generation."

#     # 1. Retrieve context based on detected metrics
#     dom_shape = metrics.get('dominant_shape', 'Unknown')
#     dom_size = metrics.get('dominant_size_bin', 'Unknown')
#     hs_score = metrics.get('Hs', metrics.get('aggregated_hazard_score', 0))

#     query = f"Physical toxicity of {dom_shape} and {dom_size} microplastics"
    
#     try:
#         # Search the database for relevant research chunks
#         docs = vector_db.similarity_search(query, k=6)
#         context = "\n\n".join([d.page_content for d in docs])
#     except Exception as e:
#         context = "Search failed. No specific scientific context retrieved."

#     # 2. Construct the Scientific Prompt (STRICT SPACING RULES)
#     prompt = f"""
#     You are "MarineInsight," an evidence-first AI ecotoxicologist. 
#     Your goal is to provide a technical analysis of microplastic hazards.

#     STRICT REPORTING RULES:
#     - Use ONLY the provided RESEARCH CONTEXT.
#     - If information is not in context, state: "No specific scientific context retrieved."
#     - Be as detailed and technical as possible.
#     - Do NOT mention specific author names or years.
#     - Do NOT use bullet points.

#     LAYOUT AND SPACING RULES:
#     1. Every section MUST start with a bold heading.
#     2. You MUST use TWO (2) line breaks after the heading so the paragraph starts on a fresh line.
#     3. Each section MUST be a single, solid paragraph. 
#     4. There must be a clear blank line between the heading and the text.

#     METRICS DATA:
#     - Aggregated Hazard Score (Hs): {hs_score}
#     - Dominant Morphology: {dom_shape}
#     - Dominant Size Class: {dom_size}
    
#     RESEARCH CONTEXT:
#     {context}

#     OUTPUT STRUCTURE EXAMPLE:
#     **I. Executive Summary**

#     [Paragraph starts here...]

#     **II. Morphological Toxicity Analysis**

#     [Paragraph starts here...]

#     ---
#     Begin the report now following this exact spacing.
#     """

#     # 3. Call Gemini with YOUR verified models
#     try:
#         response = client.models.generate_content(
#             model='gemini-2.5-flash', 
#             contents=prompt
#         )
#         return response.text
#     except Exception as e:
#         try:
#             response = client.models.generate_content(
#                 model='gemini-pro-latest', 
#                 contents=prompt
#             )
#             return response.text
#         except Exception as e2:
#             return f"Error generating report: {str(e2)}"