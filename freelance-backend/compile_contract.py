import solcx
from solcx.exceptions import SolcError # <-- We can also import it at the top
import json
import os

def compile_escrow_contract():
    """
    Compiles the Escrow.sol contract and saves its ABI and Bytecode
    to files in the project's root directory.
    """
    compiler_version = '0.8.18'
    print(f"Installing Solidity compiler version {compiler_version}...")
    
    try:
        # Install and set the compiler version
        solcx.install_solc(compiler_version)
        solcx.set_solc_version(compiler_version)
    except Exception as e:
        print(f"An unexpected error occurred during solc installation: {e}")
        return

    print("Compiler is ready. Compiling contract...")
    
    contract_path = os.path.join('contracts', 'Escrow.sol')
    
    if not os.path.exists(contract_path):
        print(f"Error: Contract file not found at {contract_path}")
        return

    with open(contract_path, 'r') as f:
        contract_source_code = f.read()

    try:
        # Compile the source code
        compiled_sol = solcx.compile_standard(
            {
                "language": "Solidity",
                "sources": {"Escrow.sol": {"content": contract_source_code}},
                "settings": {
                    "outputSelection": {
                        "*": {"*": ["abi", "metadata", "evm.bytecode.object"]}
                    }
                },
            },
            solc_version=compiler_version,
        )
    # --- THIS IS THE FIX ---
    except SolcError as e: 
    # except solcx.exceptions.SolcError as e: # <-- This also works
        print(f"Compilation Error:\n{e}")
        return

    # --- Extract ABI ---
    try:
        contract_data = compiled_sol['contracts']['Escrow.sol']['Escrow']
        abi = contract_data['abi']
        
        # Save ABI to abi.json
        abi_file_path = 'abi.json'
        with open(abi_file_path, 'w') as f:
            json.dump(abi, f, indent=4)
        print(f"Success: ABI saved to {abi_file_path}")

    except KeyError:
        print("Error: Could not find 'Escrow' contract in compilation output.")
        return

    # --- Extract Bytecode ---
    try:
        bytecode = contract_data['evm']['bytecode']['object']
        
        # Save Bytecode to bytecode.json
        bytecode_file_path = 'bytecode.json'
        with open(bytecode_file_path, 'w') as f:
            json.dump({"bytecode": bytecode}, f)
        print(f"Success: Bytecode saved to {bytecode_file_path}")

    except KeyError:
        print("Error: Could not find bytecode in compilation output.")
        return


# This allows you to run the script directly from the terminal
if __name__ == "__main__":
    compile_escrow_contract()