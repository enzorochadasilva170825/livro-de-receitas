import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Plus, Search, Clock, ChefHat, Eye, Edit, Trash2, X } from 'lucide-react'
import './App.css'

function App() {
  const [receitas, setReceitas] = useState([])
  const [filtroReceitas, setFiltroReceitas] = useState([])
  const [busca, setBusca] = useState('')
  const [receitaSelecionada, setReceitaSelecionada] = useState(null)
  const [editandoReceita, setEditandoReceita] = useState(null)
  const [modalVisualizacao, setModalVisualizacao] = useState(false)
  
  // Estado do formulário
  const [formulario, setFormulario] = useState({
    nome: '',
    tempoPreparo: '',
    dificuldade: '',
    ingredientes: [''],
    modoPreparo: '',
    imagemUrl: ''
  })

  // Carregar receitas do localStorage
  useEffect(() => {
    const receitasSalvas = localStorage.getItem('receitas')
    if (receitasSalvas) {
      const receitas = JSON.parse(receitasSalvas)
      setReceitas(receitas)
      setFiltroReceitas(receitas)
    }
  }, [])

  // Filtrar receitas por busca
  useEffect(() => {
    if (busca.trim() === '') {
      setFiltroReceitas(receitas)
    } else {
      const receitasFiltradas = receitas.filter(receita =>
        receita.nome.toLowerCase().includes(busca.toLowerCase())
      )
      setFiltroReceitas(receitasFiltradas)
    }
  }, [busca, receitas])

  // Salvar receitas no localStorage
  const salvarReceitas = (novasReceitas) => {
    localStorage.setItem('receitas', JSON.stringify(novasReceitas))
    setReceitas(novasReceitas)
  }

  // Limpar formulário
  const limparFormulario = () => {
    setFormulario({
      nome: '',
      tempoPreparo: '',
      dificuldade: '',
      ingredientes: [''],
      modoPreparo: '',
      imagemUrl: ''
    })
    setEditandoReceita(null)
  }

  // Adicionar ingrediente
  const adicionarIngrediente = () => {
    setFormulario(prev => ({
      ...prev,
      ingredientes: [...prev.ingredientes, '']
    }))
  }

  // Remover ingrediente
  const removerIngrediente = (index) => {
    if (formulario.ingredientes.length > 1) {
      setFormulario(prev => ({
        ...prev,
        ingredientes: prev.ingredientes.filter((_, i) => i !== index)
      }))
    }
  }

  // Atualizar ingrediente
  const atualizarIngrediente = (index, valor) => {
    setFormulario(prev => ({
      ...prev,
      ingredientes: prev.ingredientes.map((ing, i) => i === index ? valor : ing)
    }))
  }

  // Salvar receita
  const salvarReceita = () => {
    if (!formulario.nome.trim() || !formulario.modoPreparo.trim()) {
      alert('Nome e modo de preparo são obrigatórios!')
      return
    }

    const ingredientesFiltrados = formulario.ingredientes.filter(ing => ing.trim() !== '')
    
    const receita = {
      id: editandoReceita ? editandoReceita.id : Date.now().toString(),
      nome: formulario.nome.trim(),
      tempoPreparo: formulario.tempoPreparo.trim(),
      dificuldade: formulario.dificuldade,
      ingredientes: ingredientesFiltrados,
      modoPreparo: formulario.modoPreparo.trim(),
      imagemUrl: formulario.imagemUrl.trim(),
      criadoEm: editandoReceita ? editandoReceita.criadoEm : new Date().toISOString()
    }

    let novasReceitas
    if (editandoReceita) {
      novasReceitas = receitas.map(r => r.id === editandoReceita.id ? receita : r)
    } else {
      novasReceitas = [...receitas, receita]
    }

    salvarReceitas(novasReceitas)
    limparFormulario()
    alert(editandoReceita ? 'Receita atualizada com sucesso!' : 'Receita adicionada com sucesso!')
  }

  // Editar receita
  const editarReceita = (receita) => {
    setFormulario({
      nome: receita.nome,
      tempoPreparo: receita.tempoPreparo,
      dificuldade: receita.dificuldade,
      ingredientes: receita.ingredientes.length > 0 ? receita.ingredientes : [''],
      modoPreparo: receita.modoPreparo,
      imagemUrl: receita.imagemUrl || ''
    })
    setEditandoReceita(receita)
  }

  // Excluir receita
  const excluirReceita = (id) => {
    if (confirm('Tem certeza que deseja excluir esta receita?')) {
      const novasReceitas = receitas.filter(r => r.id !== id)
      salvarReceitas(novasReceitas)
    }
  }

  // Visualizar receita
  const visualizarReceita = (receita) => {
    setReceitaSelecionada(receita)
    setModalVisualizacao(true)
  }

  const getDificuldadeCor = (dificuldade) => {
    switch (dificuldade) {
      case 'fácil': return 'bg-green-100 text-green-800'
      case 'médio': return 'bg-yellow-100 text-yellow-800'
      case 'difícil': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="header-content flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl shadow-lg">
                <ChefHat className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Meu Livro de Receitas
              </h1>
            </div>
            <div className="search-container flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 h-4 w-4" />
                <Input
                  placeholder="Buscar receitas..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="search-input pl-10 w-64 border-orange-200 focus:border-orange-400"
                />
              </div>
              <Badge variant="secondary" className="recipe-badge text-sm bg-orange-100 text-orange-800 hover:bg-orange-200">
                {filtroReceitas.length} receita{filtroReceitas.length !== 1 ? 's' : ''}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de Receitas - Lado Esquerdo */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Suas Receitas</h2>
              {filtroReceitas.length === 0 ? (
                <Card className="empty-state p-8 text-center bg-gradient-to-br from-orange-50 to-red-50 border-2 border-dashed border-orange-200">
                  <div className="fade-in-scale">
                    <ChefHat className="h-16 w-16 text-orange-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {receitas.length === 0 ? 'Nenhuma receita ainda' : 'Nenhuma receita encontrada'}
                    </h3>
                    <p className="text-gray-500">
                      {receitas.length === 0 
                        ? 'Comece adicionando sua primeira receita!' 
                        : 'Tente buscar por outro termo.'}
                    </p>
                  </div>
                </Card>
              ) : (
                <div className="grid gap-6">
                  {filtroReceitas.map((receita, index) => (
                    <Card key={receita.id} className="recipe-card slide-in-up border-orange-100 shadow-md" style={{animationDelay: `${index * 0.1}s`}}>
                      <CardContent className="p-6">
                        <div className="recipe-card-content flex items-start space-x-4">
                          <div className="flex-shrink-0 overflow-hidden rounded-xl">
                            {receita.imagemUrl ? (
                              <img
                                src={receita.imagemUrl}
                                alt={receita.nome}
                                className="recipe-image w-24 h-24 object-cover rounded-xl shadow-md"
                                onError={(e) => {
                                  e.target.style.display = 'none'
                                }}
                              />
                            ) : (
                              <div className="w-24 h-24 bg-gradient-to-br from-orange-200 via-red-200 to-pink-200 rounded-xl flex items-center justify-center shadow-md">
                                <ChefHat className="h-10 w-10 text-orange-600" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-orange-600 transition-colors cursor-pointer" onClick={() => visualizarReceita(receita)}>
                              {receita.nome}
                            </h3>
                            <div className="flex items-center space-x-4 mb-4">
                              {receita.tempoPreparo && (
                                <div className="flex items-center text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                                  <Clock className="h-4 w-4 mr-2 text-orange-500" />
                                  {receita.tempoPreparo}
                                </div>
                              )}
                              {receita.dificuldade && (
                                <Badge className={`recipe-badge ${getDificuldadeCor(receita.dificuldade)} shadow-sm`}>
                                  {receita.dificuldade}
                                </Badge>
                              )}
                            </div>
                            <div className="recipe-actions flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => visualizarReceita(receita)}
                                className="action-button border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300"
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Ver
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => editarReceita(receita)}
                                className="action-button border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300"
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Editar
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => excluirReceita(receita.id)}
                                className="action-button border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Excluir
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Formulário - Lado Direito */}
          <div className="lg:col-span-1">
            <Card className="form-card form-sidebar sticky top-8 fade-in-scale">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2">
                  <div className="p-1 bg-white/20 rounded-lg">
                    <Plus className="h-5 w-5" />
                  </div>
                  <span className="text-lg font-bold">{editandoReceita ? 'Editar Receita' : 'Nova Receita'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div>
                  <Label htmlFor="nome" className="text-sm font-semibold text-gray-700 mb-2 block">Nome da Receita *</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Bolo de Chocolate"
                    value={formulario.nome}
                    onChange={(e) => setFormulario(prev => ({ ...prev, nome: e.target.value }))}
                    className="ingredient-input border-orange-200 focus:border-orange-400"
                  />
                </div>

                <div>
                  <Label htmlFor="tempo" className="text-sm font-semibold text-gray-700 mb-2 block">Tempo de Preparo</Label>
                  <Input
                    id="tempo"
                    placeholder="Ex: 30 minutos"
                    value={formulario.tempoPreparo}
                    onChange={(e) => setFormulario(prev => ({ ...prev, tempoPreparo: e.target.value }))}
                    className="ingredient-input border-orange-200 focus:border-orange-400"
                  />
                </div>

                <div>
                  <Label htmlFor="dificuldade">Dificuldade</Label>
                  <Select
                    value={formulario.dificuldade}
                    onValueChange={(value) => setFormulario(prev => ({ ...prev, dificuldade: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a dificuldade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fácil">Fácil</SelectItem>
                      <SelectItem value="médio">Médio</SelectItem>
                      <SelectItem value="difícil">Difícil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Ingredientes</Label>
                  <div className="space-y-2">
                    {formulario.ingredientes.map((ingrediente, index) => (
                      <div key={index} className="flex space-x-2">
                        <Input
                          placeholder={`Ingrediente ${index + 1}`}
                          value={ingrediente}
                          onChange={(e) => atualizarIngrediente(index, e.target.value)}
                        />
                        {formulario.ingredientes.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removerIngrediente(index)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={adicionarIngrediente}
                      className="w-full"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Adicionar Ingrediente
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="preparo">Modo de Preparo *</Label>
                  <Textarea
                    id="preparo"
                    placeholder="Descreva o passo a passo..."
                    rows={4}
                    value={formulario.modoPreparo}
                    onChange={(e) => setFormulario(prev => ({ ...prev, modoPreparo: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="imagem">URL da Imagem (opcional)</Label>
                  <Input
                    id="imagem"
                    placeholder="https://exemplo.com/imagem.jpg"
                    value={formulario.imagemUrl}
                    onChange={(e) => setFormulario(prev => ({ ...prev, imagemUrl: e.target.value }))}
                  />
                </div>

                <Separator />

                <div className="flex space-x-3 pt-4">
                  <Button onClick={salvarReceita} className="save-button flex-1 text-white font-semibold py-3">
                    {editandoReceita ? 'Atualizar' : 'Salvar'} Receita
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={limparFormulario}
                    className="action-button border-gray-300 text-gray-600 hover:bg-gray-50 px-6"
                  >
                    {editandoReceita ? 'Cancelar' : 'Limpar'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal de Visualização */}
      <Dialog open={modalVisualizacao} onOpenChange={setModalVisualizacao}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {receitaSelecionada && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{receitaSelecionada.nome}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                {receitaSelecionada.imagemUrl && (
                  <img
                    src={receitaSelecionada.imagemUrl}
                    alt={receitaSelecionada.nome}
                    className="w-full h-64 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                )}
                
                <div className="flex items-center space-x-4">
                  {receitaSelecionada.tempoPreparo && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      {receitaSelecionada.tempoPreparo}
                    </div>
                  )}
                  {receitaSelecionada.dificuldade && (
                    <Badge className={getDificuldadeCor(receitaSelecionada.dificuldade)}>
                      {receitaSelecionada.dificuldade}
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Ingredientes</h3>
                  <ul className="space-y-1">
                    {receitaSelecionada.ingredientes.map((ingrediente, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                        {ingrediente}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Modo de Preparo</h3>
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {receitaSelecionada.modoPreparo}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default App
