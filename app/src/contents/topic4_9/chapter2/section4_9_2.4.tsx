import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_3 } from '../figures/Figures';

export default function ComputationsOfSimplicialHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節までで、ホモロジー群の定義ができました。本節では、円周、球面、トーラス、実射影平面について、定義に従って、ホモロジー群を実際に計算します。計算を見通しよくするため、単体を1つ取り除いてもホモロジーが変わらない場合（簡約）を、先に調べます。実射影平面で、整数係数に特有の捩れ部分 <InlineMath math="\mathbb{Z}/2" /> が現れることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単体と球面のホモロジー</h2>

            <p className="leading-relaxed">頂点 <InlineMath math="v_0, \ldots, v_n" /> の張る <InlineMath math="n" /> 次元単体と、そのすべての面からなる単体的複体を、<InlineMath math="\Delta^n" /> と書きます。まず、単体が、ホモロジーの意味で1点と同じであることを示します。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (単体のホモロジー)">
                <p>単体的複体 <InlineMath math="\Delta^n" /> について、<InlineMath math="H_0(\Delta^n) \cong \mathbb{Z}" />、<InlineMath math="H_k(\Delta^n) = 0" />（<InlineMath math="k \ge 1" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_0" /> は、<InlineMath math="\Delta^n" /> が連結なので、Proposition 2.3-2 より <InlineMath math="\mathbb{Z}" /> である。<InlineMath math="k \ge 1" /> のホモロジー群を、錐の操作で調べる。<InlineMath math="c : C_k \to C_{k+1}" /> を、<InlineMath math="v_0" /> を頂点にもたない単体について <InlineMath math="c[w_0, \ldots, w_k] = [v_0, w_0, \ldots, w_k]" />、<InlineMath math="v_0" /> を頂点にもつ単体について <InlineMath math="c = 0" /> と定める。向きを取り替える関係式と整合する。</p>
                <p><InlineMath math="k \ge 1" /> とし、次を示す。</p>
                <BlockMath math="\partial c + c \partial = \mathrm{id} \quad (C_k \text{ 上})" />
                <p><InlineMath math="\sigma = [w_0, \ldots, w_k]" /> が <InlineMath math="v_0" /> を含まないとき、<InlineMath math="\displaystyle \partial [v_0, w_0, \ldots, w_k] = \sigma - \sum_i (-1)^i [v_0, \ldots, \hat{w}_i, \ldots, w_k] = \sigma - c \partial \sigma" /> である。<InlineMath math="\sigma = [v_0, w_1, \ldots, w_k]" /> のときは、<InlineMath math="c \sigma = 0" /> で、<InlineMath math="\partial \sigma" /> のうち、<InlineMath math="v_0" /> を含まない項は、<InlineMath math="[w_1, \ldots, w_k]" /> だけなので、<InlineMath math="c \partial \sigma = [v_0, w_1, \ldots, w_k] = \sigma" /> である。</p>
                <p>したがって、<InlineMath math="z \in Z_k" /> ならば、<InlineMath math="z = \partial c z + c \partial z = \partial (cz) \in B_k" /> で、<InlineMath math="H_k = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単体の境界（真の面の全体）は球面になります（Example 2.1-4）。そのホモロジー群は、単体の結果から、次のように求まります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (球面のホモロジー)">
                <p><InlineMath math="n \ge 1" /> とし、<InlineMath math="K = \partial \Delta^{n+1}" />（<InlineMath math="\Delta^{n+1}" /> の真の面の全体、<InlineMath math="S^n" /> の三角形分割）とする。このとき、次が成り立つ。</p>
                <BlockMath math="H_k(K) \cong \begin{cases} \mathbb{Z} & (k = 0, n) \\ 0 & (\text{それ以外}) \end{cases}" />
                <p>特に、<InlineMath math="H_n(K)" /> は、<InlineMath math="\partial [v_0, \ldots, v_{n+1}]" /> のホモロジー類で生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_k(K) = C_k(\Delta^{n+1})" />（<InlineMath math="k \le n" />）で、<InlineMath math="C_{n+1}(K) = 0" /> である。<InlineMath math="k < n" /> では、<InlineMath math="Z_k, B_k" /> が、<InlineMath math="\Delta^{n+1}" /> のものと一致するので、Proposition 2.4-1 より、<InlineMath math="H_0(K) = \mathbb{Z}" />、<InlineMath math="H_k(K) = 0" />（<InlineMath math="1 \le k < n" />）である。</p>
                <p><InlineMath math="k = n" /> では、<InlineMath math="B_n(K) = 0" /> で、<InlineMath math="H_n(K) = Z_n(K) = Z_n(\Delta^{n+1})" /> である。Proposition 2.4-1 より、<InlineMath math="H_n(\Delta^{n+1}) = 0" /> なので、<InlineMath math="Z_n(\Delta^{n+1}) = \mathrm{im}\, \partial_{n+1}" /> で、<InlineMath math="\Delta^{n+1}" /> の <InlineMath math="(n+1)" /> 次元単体は <InlineMath math="\sigma = [v_0, \ldots, v_{n+1}]" /> だけである。さらに、<InlineMath math="Z_{n+1}(\Delta^{n+1}) = B_{n+1}(\Delta^{n+1}) = 0" /> なので、<InlineMath math="\partial_{n+1}" /> は単射で、<InlineMath math="Z_n(K) = \mathbb{Z}\, \partial \sigma \cong \mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">得られた結果を、具体的な場合で確認します。</p>

            <ContentBox type="example" title="Example 2.4-1 (円周と2次元球面)">
                <p><InlineMath math="n = 1" /> のとき、三角形の周（円周）で <InlineMath math="H_1 \cong \mathbb{Z}" /> で、生成元は <InlineMath math="\partial [v_0, v_1, v_2] = [v_1, v_2] - [v_0, v_2] + [v_0, v_1]" /> のホモロジー類である。<InlineMath math="n = 2" /> のとき、四面体の表面（2次元球面）で、<InlineMath math="H_0 = H_2 = \mathbb{Z}" />、<InlineMath math="H_1 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">簡約とグラフのホモロジー</h2>

            <p className="leading-relaxed">曲面のホモロジー群を、単体の個数が多いままで計算するのは、現実的ではありません。そこで、ホモロジーを変えずに、単体を2個ずつ減らしていく操作を導入します。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (基本簡約)">
                <p>単体的複体 <InlineMath math="K" /> の単体の組 <InlineMath math="(\sigma, \tau)" /> が、次の条件を満たすとき、<InlineMath math="\sigma" /> を <InlineMath math="\tau" /> の<b>自由面（free face）</b>という。</p>
                <p>(1) <InlineMath math="\sigma" /> は <InlineMath math="\tau" /> の面で、<InlineMath math="\dim \tau = \dim \sigma + 1" /> である。</p>
                <p>(2) <InlineMath math="\sigma" /> を面にもつ単体は、<InlineMath math="\sigma" /> 自身と <InlineMath math="\tau" /> だけである。</p>
                <p>このとき、<InlineMath math="K' = K \setminus \{\sigma, \tau\}" /> は <InlineMath math="K" /> の部分複体で、<InlineMath math="K" /> から <InlineMath math="K'" /> への操作を<b>基本簡約（elementary collapse）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (基本簡約の例)">
                <p>三角形 <InlineMath math="[v_0, v_1, v_2]" /> とその面からなる複体 <InlineMath math="\Delta^2" /> では、辺 <InlineMath math="\sigma = [v_0, v_1]" /> が、三角形 <InlineMath math="\tau" /> の自由面である。基本簡約で、<InlineMath math="\sigma, \tau" /> を取り除くと、<InlineMath math="\{v_0, v_1, v_2, [v_1, v_2], [v_0, v_2]\}" /> が残る。これは、線分2本からなる複体である。</p>
            </ContentBox>

            <p className="leading-relaxed">基本簡約は、ホモロジー群を変えません。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (基本簡約とホモロジー)">
                <p><InlineMath math="K'" /> が <InlineMath math="K" /> から基本簡約で得られるとき、包含写像は、すべての <InlineMath math="n" /> でホモロジー群の同型 <InlineMath math="H_n(K') \to H_n(K)" /> を導く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim \sigma = m" /> とし、<InlineMath math="\tau = [v_0, \ldots, v_m, w]" />、<InlineMath math="\sigma = [v_0, \ldots, v_m]" /> と向きを選ぶと、<InlineMath math="\partial \tau = \varepsilon \sigma + \beta" /> と書ける。ここで、<InlineMath math="\varepsilon = (-1)^{m+1}" />、<InlineMath math="\beta \in C_m(K')" /> である。<InlineMath math="C(K) = C(K') \oplus \mathbb{Z}\sigma \oplus \mathbb{Z}\tau" /> と分解されるので、<InlineMath math="r : C(K) \to C(K')" /> と <InlineMath math="h : C(K) \to C(K)" /> を、次で定める。</p>
                <BlockMath math="\begin{aligned} r|_{C(K')} &= \mathrm{id}, \quad r(\sigma) = -\varepsilon \beta, \quad r(\tau) = 0 \\ h(\sigma) &= \varepsilon \tau, \quad h = 0 \ (\sigma \text{ 以外の生成元上}) \end{aligned}" />
                <p><InlineMath math="r" /> が鎖写像であることを確かめる。<InlineMath math="\tau" /> では、<InlineMath math="r(\partial \tau) = \varepsilon(-\varepsilon \beta) + \beta = 0 = \partial r(\tau)" /> である。<InlineMath math="\sigma" /> では、<InlineMath math="\partial \beta = \partial \partial \tau - \varepsilon \partial \sigma = -\varepsilon \partial \sigma" /> なので、<InlineMath math="\partial r(\sigma) = -\varepsilon \partial \beta = \partial \sigma = r(\partial \sigma)" /> である。<InlineMath math="K'" /> の単体では、<InlineMath math="\sigma" /> を面にもたないので、明らかである。</p>
                <p>次に、<InlineMath math="\mathrm{id} - i r = \partial h + h \partial" /> を確かめる（<InlineMath math="i" /> は包含）。<InlineMath math="\sigma" /> では、左辺は <InlineMath math="\sigma + \varepsilon \beta" />、右辺は <InlineMath math="\partial (\varepsilon \tau) = \varepsilon(\varepsilon \sigma + \beta) = \sigma + \varepsilon \beta" /> で一致する。<InlineMath math="\tau" /> では、左辺は <InlineMath math="\tau" />、右辺は <InlineMath math="h(\partial \tau) = h(\varepsilon \sigma + \beta) = \tau" /> である。ほかの生成元では、両辺とも0である。したがって、<InlineMath math="r \circ i = \mathrm{id}" /> と <InlineMath math="i \circ r \simeq \mathrm{id}" /> から、<InlineMath math="i_*" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1次元の複体（グラフ）のホモロジー群は、頂点の個数と辺の個数だけで決まります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-3 (グラフのホモロジー)">
                <p>連結なグラフ <InlineMath math="G" />（頂点 <InlineMath math="V" /> 個、辺 <InlineMath math="E" /> 個の1次元単体的複体）について、<InlineMath math="H_0(G) \cong \mathbb{Z}" />、<InlineMath math="H_1(G)" /> は階数 <InlineMath math="E - V + 1" /> の自由アーベル群、<InlineMath math="H_k(G) = 0" />（<InlineMath math="k \ge 2" />）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H_0" /> は Proposition 2.3-2 による。<InlineMath math="H_1(G) = Z_1(G) = \ker \partial_1" /> は、自由アーベル群 <InlineMath math="C_1(G)" /> の部分群なので自由で、その階数は、Proposition 2.3-3 より、<InlineMath math="E - \mathrm{rank}\, B_0" /> である。<InlineMath math="H_0 = \mathbb{Z}" /> から <InlineMath math="\mathrm{rank}\, B_0 = V - 1" /> なので、階数は <InlineMath math="E - V + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トーラスのホモロジー</h2>

            <p className="leading-relaxed">閉曲面の三角形分割では、各辺が、ちょうど2つの三角形に含まれます。三角形を1つ取り除いた複体は、基本簡約を繰り返すと、グラフにつぶれます。</p>

            <ContentBox type="lemma" title="Lemma 2.4-2 (三角形を1つ除いた曲面の簡約)">
                <p>2次元単体的複体 <InlineMath math="K" /> が、(i) 各辺がちょうど2つの三角形に含まれ、(ii) 三角形どうしを、共通の辺で順につないで、すべての三角形に到達できる、という条件を満たすとする。三角形 <InlineMath math="t_0" /> を1つ選んで、<InlineMath math="K_0 = K \setminus \{t_0\}" /> とおく。このとき、<InlineMath math="K_0" /> は、基本簡約を繰り返して、頂点の個数が <InlineMath math="K" /> と同じで、辺の個数が <InlineMath math="E - (F - 1)" /> のグラフ <InlineMath math="G" /> になる。ただし、<InlineMath math="E, F" /> は、<InlineMath math="K" /> の辺と三角形の個数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t_0" /> から、共通の辺を介して到達する最短の段数 <InlineMath math="d(t)" /> で、三角形を並べる。<InlineMath math="d(t) \ge 1" /> の三角形 <InlineMath math="t" /> には、<InlineMath math="d(t') = d(t) - 1" /> の三角形 <InlineMath math="t'" /> が、辺 <InlineMath math="e" /> を共有している。<InlineMath math="d" /> の小さい順に、三角形を取り除く（辺 <InlineMath math="e" /> と合わせて）。<InlineMath math="t" /> を取り除く時点で、<InlineMath math="t'" /> はすでに取り除かれている（<InlineMath math="t' = t_0" /> か、<InlineMath math="d" /> がより小さい）ので、条件 (i) より、<InlineMath math="e" /> を含む三角形は <InlineMath math="t" /> だけで、<InlineMath math="e" /> は <InlineMath math="t" /> の自由面である。したがって、<InlineMath math="F - 1" /> 回の基本簡約で、すべての三角形が、同数の辺とともに取り除かれる。頂点は取り除かれない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">取り除いた三角形を戻すときの、ホモロジー群の変化を、次の補題で記述します。</p>

            <ContentBox type="lemma" title="Lemma 2.4-3 (三角形を戻すときのホモロジー)">
                <p><InlineMath math="K" /> を2次元単体的複体、<InlineMath math="t_0" /> を三角形、<InlineMath math="K_0 = K \setminus \{t_0\}" /> とし、<InlineMath math="H_2(K_0) = 0" /> とする。このとき、<InlineMath math="\partial t_0 \in Z_1(K_0)" /> のホモロジー類 <InlineMath math="\gamma = [\partial t_0] \in H_1(K_0)" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="H_1(K) \cong H_1(K_0) / \langle \gamma \rangle" /> である。</p>
                <p>(2) <InlineMath math="H_2(K) \cong \{ n \in \mathbb{Z} : n \gamma = 0 \}" /> で、同型は、2サイクル <InlineMath math="x + n t_0" /> に、係数 <InlineMath math="n" /> を対応させる写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_2(K) = C_2(K_0) \oplus \mathbb{Z} t_0" /> で、<InlineMath math="C_1, C_0" /> は共通なので、<InlineMath math="Z_1(K) = Z_1(K_0)" />、<InlineMath math="B_1(K) = B_1(K_0) + \mathbb{Z} \partial t_0" /> である。これより (1) を得る。<InlineMath math="K_0" /> に3次元単体はないので、<InlineMath math="Z_2(K_0) = H_2(K_0) = 0" /> である。2サイクル <InlineMath math="x + n t_0" /> について、<InlineMath math="\partial x = -n \partial t_0" /> で、<InlineMath math="x \in C_2(K_0)" /> は、<InlineMath math="Z_2(K_0) = 0" /> より、<InlineMath math="n" /> から一意に決まる。逆に、<InlineMath math="n \gamma = 0" />、すなわち <InlineMath math="n \partial t_0 \in B_1(K_0)" /> ならば、<InlineMath math="\partial x = -n \partial t_0" /> となる <InlineMath math="x" /> がある。よって (2) が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスの三角形分割として、正方形を <InlineMath math="3 \times 3" /> のマス目に分け、各マス目を対角線で2つの三角形に分けて、向かい合う辺を同一視したものを考えます。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (トーラスの三角形分割)">
                <p>頂点集合を <InlineMath math="(\mathbb{Z}/3)^2 \ni (i, j)" /> とし、各 <InlineMath math="(i, j)" /> について、<InlineMath math="a = (i, j)" />、<InlineMath math="b = (i+1, j)" />、<InlineMath math="c = (i+1, j+1)" />、<InlineMath math="d = (i, j+1)" /> とおき、2つの三角形を次で定める。</p>
                <BlockMath math="T_{ij} = [a, b, c], \qquad U_{ij} = [a, d, c]" />
                <p>これらの18個の三角形と、その辺（27個）と頂点（9個）からなる単体的複体を <InlineMath math="K_T" /> とする。<InlineMath math="|K_T|" /> は、トーラス <InlineMath math="T^2" /> と同相である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 (トーラスの三角形分割の辺)">
                <p>辺は、水平辺 <InlineMath math="[(i,j), (i+1,j)]" />、鉛直辺 <InlineMath math="[(i,j), (i,j+1)]" />、対角辺 <InlineMath math="[(i,j), (i+1,j+1)]" /> の3種類が、各9本ずつである。水平辺 <InlineMath math="[(i,j), (i+1,j)]" /> は <InlineMath math="T_{ij}" /> と <InlineMath math="U_{i,j-1}" /> に、鉛直辺 <InlineMath math="[(i,j), (i,j+1)]" /> は <InlineMath math="U_{ij}" /> と <InlineMath math="T_{i-1,j}" /> に、対角辺は <InlineMath math="T_{ij}" /> と <InlineMath math="U_{ij}" /> に、ちょうど1回ずつ含まれる。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>トーラスの三角形分割。</>}>
                <Fig2_4_3 />
            </Figure>

            <p className="leading-relaxed">この三角形分割を使って、トーラスのホモロジー群を求めます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-4 (トーラスのホモロジー群)">
                <p>トーラス <InlineMath math="T^2" /> について、次が成り立つ。</p>
                <BlockMath math="H_0 \cong \mathbb{Z}, \qquad H_1 \cong \mathbb{Z}^2, \qquad H_2 \cong \mathbb{Z}" />
                <p><InlineMath math="H_2" /> は、2サイクル <InlineMath math="\displaystyle \sum_{i,j} (T_{ij} - U_{ij})" /> のホモロジー類で生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K_T" /> は連結で、Example 2.4-3 より、Lemma 2.4-2 の条件 (i)、(ii) を満たす（隣り合うマス目の三角形は、共通の辺をもつ）。<InlineMath math="V = 9, E = 27, F = 18" /> なので、<InlineMath math="K_0 = K_T \setminus \{t_0\}" /> は、頂点9、辺10のグラフに簡約される。Lemma 2.4-1 と Proposition 2.4-3 より、<InlineMath math="H_1(K_0) \cong \mathbb{Z}^{10 - 9 + 1} = \mathbb{Z}^2" />、<InlineMath math="H_2(K_0) = 0" /> である。</p>
                <p>次に、<InlineMath math="z = \sum (T_{ij} - U_{ij})" /> の境界を計算する。<InlineMath math="\partial T_{ij} = [b, c] - [a, c] + [a, b]" />、<InlineMath math="\partial U_{ij} = [d, c] - [a, c] + [a, d]" /> より、次のようになる。</p>
                <BlockMath math="\partial (T_{ij} - U_{ij}) = [b, c] + [a, b] - [d, c] - [a, d]" />
                <p>これを <InlineMath math="(i, j)" /> について足すと、水平辺 <InlineMath math="[a, b]" /> と <InlineMath math="[d, c]" />（それぞれ高さ <InlineMath math="j" /> と <InlineMath math="j + 1" /> の水平辺）、鉛直辺 <InlineMath math="[b, c]" /> と <InlineMath math="[a, d]" />（それぞれ <InlineMath math="i + 1" /> 列と <InlineMath math="i" /> 列の鉛直辺）が、すべて打ち消し合う。よって <InlineMath math="\partial z = 0" /> である。</p>
                <p><InlineMath math="t_0 = T_{00}" /> と選ぶと、<InlineMath math="z" /> における <InlineMath math="t_0" /> の係数は <InlineMath math="1" /> で、<InlineMath math="z = t_0 + x" />（<InlineMath math="x \in C_2(K_0)" />）と書ける。<InlineMath math="\partial z = 0" /> より、<InlineMath math="\partial t_0 = -\partial x \in B_1(K_0)" /> で、<InlineMath math="\gamma = 0" /> である。Lemma 2.4-3 より、<InlineMath math="H_1(T^2) \cong H_1(K_0) \cong \mathbb{Z}^2" />、<InlineMath math="H_2(T^2) \cong \mathbb{Z}" /> で、<InlineMath math="t_0" /> の係数が <InlineMath math="1" /> の2サイクル <InlineMath math="z" /> が、生成元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実射影平面のホモロジー</h2>

            <p className="leading-relaxed">実射影平面は、頂点が6個の三角形分割をもちます。10個の三角形を、次の頂点の組で与えます。</p>

            <ContentBox type="definition" title="Definition 2.4-3 (実射影平面の三角形分割)">
                <p>頂点集合を <InlineMath math="\{1, 2, 3, 4, 5, 6\}" /> とし、10個の三角形を、頂点の組 <InlineMath math="124,\ 126,\ 135,\ 136,\ 145,\ 234,\ 235,\ 256,\ 346,\ 456" /> で与える。これらの辺（15本）と頂点からなる単体的複体を <InlineMath math="K_P" /> とする。<InlineMath math="|K_P|" /> は、実射影平面と同相である（半二十面体）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-4 (実射影平面の三角形分割の確認)">
                <p>15本の辺は、すべての頂点の対 <InlineMath math="\{i, j\}" /> で、各辺が、ちょうど2つの三角形に含まれる。たとえば、辺 <InlineMath math="12" /> は <InlineMath math="124" /> と <InlineMath math="126" /> に、辺 <InlineMath math="35" /> は <InlineMath math="135" /> と <InlineMath math="235" /> に含まれる。オイラー標数は <InlineMath math="6 - 15 + 10 = 1" /> で、<InlineMath math="\chi(\mathbb{R}P^2) = 1" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この三角形分割を使って、実射影平面のホモロジー群を求めます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-5 (実射影平面のホモロジー群)">
                <p>実射影平面について、次が成り立つ。</p>
                <BlockMath math="H_0 \cong \mathbb{Z}, \qquad H_1 \cong \mathbb{Z}/2, \qquad H_2 = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="t_0 = 124" /> とし、<InlineMath math="K_0 = K_P \setminus \{t_0\}" /> とおく。<InlineMath math="t_0" /> の3辺 <InlineMath math="12, 14, 24" /> は、それぞれ三角形 <InlineMath math="126, 145, 234" /> にも含まれる。辺 <InlineMath math="12, 14, 24" /> を、それぞれ三角形 <InlineMath math="126, 145, 234" /> の自由面として簡約し、続いて、辺 <InlineMath math="16, 26, 15, 45, 23, 34" /> を、それぞれ三角形 <InlineMath math="136, 256, 135, 456, 235, 346" /> の自由面として簡約すると、辺 <InlineMath math="13, 35, 25, 56, 46, 36" /> からなる、頂点6個、辺6個の連結なグラフ <InlineMath math="G" /> が残る。Proposition 2.4-3 より、<InlineMath math="H_1(K_0) = H_1(G) \cong \mathbb{Z}" />、<InlineMath math="H_2(K_0) = 0" /> で、<InlineMath math="G" /> のただ1つの閉じた道 <InlineMath math="3 \to 5 \to 6 \to 3" /> のサイクル <InlineMath math="g = [3,5] + [5,6] - [3,6]" /> が生成元である。</p>
                <p>次に、<InlineMath math="\partial t_0 = [1,2] + [2,4] - [1,4]" /> のホモロジー類を、<InlineMath math="g" /> で表す。<InlineMath math="K_0" /> の三角形の境界は、<InlineMath math="B_1(K_0)" /> に入るので、たとえば、<InlineMath math="\partial [1,2,6] = [2,6] - [1,6] + [1,2]" /> から、<InlineMath math="[1,2] \equiv [1,6] - [2,6]" /> である。同様に、次の関係が得られる。</p>
                <BlockMath math="\begin{aligned} [1,4] &\equiv [1,5] - [4,5], & [2,4] &\equiv [3,4] + [2,3] \\ [1,6] &\equiv [3,6] + [1,3], & [2,6] &\equiv [5,6] + [2,5] \\ [1,5] &\equiv [3,5] + [1,3], & [4,5] &\equiv [4,6] - [5,6] \\ [2,3] &\equiv [2,5] - [3,5], & [3,4] &\equiv [3,6] - [4,6] \end{aligned}" />
                <p>これらを順に代入すると、次を得る。</p>
                <BlockMath math="\begin{aligned} \partial t_0 &\equiv ([1,6] - [2,6]) + ([3,4] + [2,3]) \\ &\quad - ([1,5] - [4,5]) \\ &\equiv 2[3,6] - 2[5,6] - 2[3,5] = -2g \end{aligned}" />
                <p>すなわち <InlineMath math="\gamma = -2[g]" /> で、<InlineMath math="[g]" /> は <InlineMath math="H_1(K_0) \cong \mathbb{Z}" /> の生成元である。Lemma 2.4-3 より、<InlineMath math="H_1(K_P) \cong \mathbb{Z} / 2\mathbb{Z}" /> で、<InlineMath math="H_2(K_P) \cong \{ n : -2n = 0 \} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">計算結果の意味を、補足します。</p>

            <ContentBox type="remark" title="捩れ部分群と向き付け不可能性">
                <p>実射影平面の <InlineMath math="H_1 = \mathbb{Z}/2" /> は、辺の列 <InlineMath math="g" /> が、それ自身は境界でないが、2倍すると、全三角形の和の境界になることに対応します。トーラスでは、すべての三角形に、矛盾なく向きを与えられる（<InlineMath math="z" /> が2サイクルになる）ので、<InlineMath math="H_2 = \mathbb{Z}" /> で捩れは現れません。一方、実射影平面では、向きを矛盾なくそろえられないので、<InlineMath math="H_2 = 0" /> で、<InlineMath math="H_1" /> に捩れが生じます。この関係は、一般に、閉曲面の向き付け可能性と捩れの関係として成り立ちます（§7.1）。第5章の胞体ホモロジーを使うと、これらの計算は、ずっと簡単になります。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単体 <InlineMath math="\Delta^n" /> のホモロジーは1点と同じで、<InlineMath math="\partial \Delta^{n+1}" />（<InlineMath math="S^n" />）は <InlineMath math="H_0 = H_n = \mathbb{Z}" /> である（Proposition 2.4-1, Proposition 2.4-2）。</li>
                    <li>基本簡約は、ホモロジー群を変えない（Lemma 2.4-1）。</li>
                    <li>トーラスは <InlineMath math="H_1 = \mathbb{Z}^2" />、<InlineMath math="H_2 = \mathbb{Z}" /> である（Proposition 2.4-4）。</li>
                    <li>実射影平面は <InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> で、整数係数に特有の捩れが現れる（Proposition 2.4-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
