def search_list(input_list, search_term): #really short 'return [item for item in input_list if search_term in item[0]]'
    search_term = search_term.lower()
    search_term_list = search_term.split()
    
    output=[]
    for item in input_list:
        for word in search_term_list:
            if item[0].find(word) == -1: #will return -1 if word isn't found. item[0] is product name
                break
        else:                    #in python else can be used with for loop
            output.append(item)
    return output

def alphabetise_list(input, is_sorted):
    if not is_sorted:
        output = sorted(input, key=lambda x: x[0])
    else:
        output = sorted(input, key=lambda x: x[0], reverse=True)
    return output    

def compound_search(search_terms, all_products):
    output_list = []
    term_list = [term.strip() for term in search_terms.split(',') if term.strip()]

    for term in term_list:
        matches = search_list(all_products, term)  # returns a list of lists
        output_list.extend(matches)

    output_list = remove_duplicates(output_list)  # now works with lists

    return output_list


def remove_duplicates(lst):
    output = []
    for item in lst:
        if item not in output:   # works even if item is a list
            output.append(item)
    return output