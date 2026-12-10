import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SardsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">§1.1 では、臨界値と正則値を定義しました。臨界点が多くあっても、臨界値は「ほとんど」ないというのが、サードの定理の主張です。この定理によって、正則値は至るところに存在し、正則値の逆像として得られる部分多様体を、自由に利用できるようになります。本節では、まず「測度ゼロ」という概念を、ルベーグ測度の理論を使わずに、立方体による被覆だけで定義します。そのうえで、定理を証明し、帰結を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測度ゼロの集合</h2>

            <p className="leading-relaxed">臨界値の集合が「小さい」ことを正確に述べるために、ユークリッド空間の部分集合の大きさを測る最小限の概念を導入します。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (測度ゼロの集合)">
                <p><InlineMath math="A \subset \mathbb{R}^n" /> が<b>測度ゼロ（measure zero）</b>であるとは、任意の <InlineMath math="\varepsilon > 0" /> に対し、各辺が座標軸に平行な閉直方体の可算個の族 <InlineMath math="\{B_j\}" /> で、次を満たすものがとれることをいう。</p>
                <BlockMath math="A \subset \bigcup_j B_j, \qquad \sum_j \mathrm{vol}(B_j) < \varepsilon" />
                <p>ここで <InlineMath math="\mathrm{vol}(B_j)" /> は、<InlineMath math="B_j" /> の各辺の長さの積である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (測度ゼロの集合の例)">
                <p>(1) 1点 <InlineMath math="\{a\} \subset \mathbb{R}^n" /> は、辺の長さ <InlineMath math="\eta" /> の立方体 <InlineMath math="a + [0, \eta]^n" /> で覆われ、体積は <InlineMath math="\eta^n" /> である。<InlineMath math="\eta^n < \varepsilon" /> となるようにとれば、測度ゼロである。可算個の点からなる集合は、<InlineMath math="j" /> 番目の点を体積 <InlineMath math="\varepsilon 2^{-j-1}" /> の立方体で覆えば、体積の総和が <InlineMath math="\varepsilon" /> 未満になり、測度ゼロである。</p>
                <p>(2) 超平面 <InlineMath math="H = \mathbb{R}^{n-1} \times \{0\} \subset \mathbb{R}^n" /> は測度ゼロである。実際、<InlineMath math="H_k = [-k, k]^{n-1} \times \{0\}" /> は、直方体 <InlineMath math="[-k, k]^{n-1} \times [0, \eta]" /> で覆われ、体積は <InlineMath math="(2k)^{n-1} \eta" /> である。<InlineMath math="\eta" /> は任意に小さくとれるので、<InlineMath math="H_k" /> は測度ゼロで、可算和 <InlineMath math="\displaystyle H = \bigcup_k H_k" /> も測度ゼロである（Lemma 1.2-1 (1)）。</p>
            </ContentBox>

            <p className="leading-relaxed">測度ゼロの集合の基本的な性質をまとめます。特に (3) は、測度ゼロの集合が「小さい」ことの最低限の保証で、後に、正則値の集合が稠密であることを導くために使います。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (測度ゼロの集合の基本性質)">
                <p>(1) 測度ゼロの集合の部分集合、および、測度ゼロの集合の可算個の和集合は、測度ゼロである。</p>
                <p>(2) 定義の直方体を、立方体に置き換えても、同じ概念になる。</p>
                <p>(3) 空でない開集合は、測度ゼロでない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 部分集合については、被覆がそのまま使える。可算和については、<InlineMath math="A_i" />（<InlineMath math="i = 1, 2, \ldots" />）が測度ゼロならば、<InlineMath math="A_i" /> を体積の総和が <InlineMath math="\varepsilon 2^{-i-1}" /> 未満の可算個の直方体で覆い、すべてを集めると、<InlineMath math="\bigcup A_i" /> を、体積の総和が <InlineMath math="\varepsilon" /> 未満の可算個の直方体で覆える。</p>
                <p>(2) 立方体は直方体なので、立方体による被覆があれば直方体による被覆である。逆に、辺の長さが <InlineMath math="s_1 \le s_2 \le \cdots \le s_n" /> の直方体 <InlineMath math="B" /> を考える。最短の辺 <InlineMath math="s_1" /> を1辺とする立方体で <InlineMath math="B" /> を敷き詰めると、<InlineMath math="i" /> 番目の方向に <InlineMath math="\lceil s_i / s_1 \rceil \le 2 s_i / s_1" /> 個必要である。したがって、立方体の個数は <InlineMath math="2^{n-1} s_2 \cdots s_n / s_1^{n-1}" /> 個以下で、体積の総和は <InlineMath math="2^{n-1} \mathrm{vol}(B)" /> 以下である。<InlineMath math="s_1 = 0" /> のときは、<InlineMath math="B" /> は体積 <InlineMath math="0" /> の退化した直方体で、任意に小さな立方体で覆える。よって、直方体による被覆の体積を <InlineMath math="\varepsilon / 2^{n-1}" /> 未満にとっておけばよい。</p>
                <p>(3) 開集合は、閉立方体 <InlineMath math="Q" />（1辺 <InlineMath math="a > 0" />）を含む。<InlineMath math="Q" /> が測度ゼロならば、立方体の可算個の族 <InlineMath math="\{C_j\}" /> が <InlineMath math="Q" /> を覆い、<InlineMath math="\displaystyle \sum_j \mathrm{vol}(C_j) < a^n / 2" /> となる（(2) による）。各 <InlineMath math="C_j" /> を、同じ中心で辺を少し伸ばした開立方体 <InlineMath math="C_j'" /> で置き換え、<InlineMath math="\displaystyle \sum_j \mathrm{vol}(C_j') < a^n / 2" /> を保つ。<InlineMath math="Q" /> はコンパクトなので、有限個の <InlineMath math="C_1', \ldots, C_N'" /> で覆われる。リーマン積分の単調性と線形性より、<InlineMath math="\displaystyle \chi_Q \le \sum_{j \le N} \chi_{C_j'}" /> の両辺を積分して、<InlineMath math="\displaystyle a^n \le \sum_{j \le N} \mathrm{vol}(C_j') < a^n / 2" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、測度ゼロの集合が、滑らかな写像で保たれることを示します。これにより、多様体上で測度ゼロの概念を、チャートによらずに定義できます。</p>

            <ContentBox type="lemma" title={<span>Lemma 1.2-2 (<InlineMath math="C^1" /> 写像による像)</span>}>
                <p><InlineMath math="U \subset \mathbb{R}^n" /> を開集合、<InlineMath math="g : U \to \mathbb{R}^n" /> を <InlineMath math="C^1" /> 級の写像とする。<InlineMath math="A \subset U" /> が測度ゼロならば、<InlineMath math="g(A)" /> も測度ゼロである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> は、可算個のコンパクトな立方体 <InlineMath math="K_i" /> の和集合である。<InlineMath math="K_i" /> は凸なので、平均値の不等式から、<InlineMath math="g" /> は <InlineMath math="K_i" /> 上でリプシッツ連続である。すなわち、ある定数 <InlineMath math="L_i" /> があって、<InlineMath math="x, y \in K_i" /> に対し <InlineMath math="|g(x) - g(y)| \le L_i |x - y|" /> が成り立つ。Lemma 1.2-1 (1) により、<InlineMath math="A \cap K_i" /> の像が測度ゼロであることを示せば十分である。</p>
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="A \cap K_i" /> は測度ゼロなので、Lemma 1.2-1 (2) により、1辺 <InlineMath math="s_j" /> の立方体 <InlineMath math="C_j" /> の可算個の族で、<InlineMath math="\displaystyle \sum_j s_j^n < \varepsilon" /> となるものが、<InlineMath math="A \cap K_i" /> を覆う。<InlineMath math="C_j \cap K_i" /> の2点の距離は <InlineMath math="\sqrt{n}\, s_j" /> 以下なので、その像の2点の距離は <InlineMath math="L_i \sqrt{n}\, s_j" /> 以下である。したがって、<InlineMath math="g(C_j \cap K_i)" /> は、その1点を中心とする、1辺 <InlineMath math="2 L_i \sqrt{n}\, s_j" /> の立方体に含まれる。この立方体の体積の総和は、次のように評価できる。</p>
                <BlockMath math="\sum_j (2 L_i \sqrt{n}\, s_j)^n < (2 L_i \sqrt{n})^n \, \varepsilon" />
                <p><InlineMath math="\varepsilon" /> は任意なので、<InlineMath math="g(A \cap K_i)" /> は測度ゼロである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 1.2-2 によって、チャートの取り替え（微分同相）が測度ゼロの性質を保つので、多様体の部分集合に対して、次のように測度ゼロを定義できます。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (多様体の測度ゼロの部分集合)">
                <p><InlineMath math="N" /> を <InlineMath math="n" /> 次元の滑らかな多様体とする。部分集合 <InlineMath math="A \subset N" /> が<b>測度ゼロ</b>であるとは、<InlineMath math="N" /> のすべてのチャート <InlineMath math="(V, \psi)" /> について、<InlineMath math="\psi(A \cap V)" /> が <InlineMath math="\mathbb{R}^n" /> の測度ゼロの集合であることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (多様体上の測度ゼロの集合)">
                <p>(1) 球面 <InlineMath math="S^2" /> の赤道 <InlineMath math="\{z = 0\}" /> は測度ゼロである。実際、北極からの立体射影のチャートでは、赤道は単位円周に移る。単位円周は、滑らかな写像 <InlineMath math="G(\theta, t) = (1 + t)(\cos\theta, \sin\theta)" /> による、測度ゼロの集合 <InlineMath math="\mathbb{R} \times \{0\}" /> の像であり、Lemma 1.2-2 と Example 1.2-1 (2) から測度ゼロである。他のチャートへは、座標変換（微分同相）を通して移る。</p>
                <p>(2) 滑らかな多様体の可算集合は、測度ゼロである。チャートの像は可算集合で、Example 1.2-1 (1) から測度ゼロである。</p>
            </ContentBox>

            <p className="leading-relaxed">チャートによって取り替えられるので、定義の「すべてのチャート」は、「可算個のチャートからなるアトラスの各チャート」で置き換えても同値です（Lemma 1.2-1 (1) と Lemma 1.2-2）。サードの定理の証明では、低次元の多様体の像についての次の補題も使います。</p>

            <ContentBox type="lemma" title="Lemma 1.2-3 (低次元の多様体の像)">
                <p><InlineMath math="F : M \to N" /> を滑らかな写像とし、<InlineMath math="\dim M < \dim N" /> とする。このとき、<InlineMath math="F(M)" /> は <InlineMath math="N" /> の測度ゼロの部分集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = \dim M" />、<InlineMath math="n = \dim N" /> とする。<InlineMath math="M" /> は第二可算なので、可算個のチャート <InlineMath math="(U_i, \varphi_i)" /> で覆われる。<InlineMath math="N" /> のチャート <InlineMath math="(V, \psi)" /> を1つとる。<InlineMath math="W_i = U_i \cap F^{-1}(V)" /> とおくと、<InlineMath math="\displaystyle \psi(F(M) \cap V) = \bigcup_i \psi(F(W_i))" /> である。各 <InlineMath math="i" /> について、<InlineMath math="\varphi_i(W_i) \times \mathbb{R}^{n-m}" /> は <InlineMath math="\mathbb{R}^n" /> の開集合で、次の写像 <InlineMath math="G" /> は滑らかである。</p>
                <BlockMath math="G(x, t) = \psi \circ F \circ \varphi_i^{-1}(x) \qquad (x \in \varphi_i(W_i),\ t \in \mathbb{R}^{n-m})" />
                <p>このとき <InlineMath math="\psi(F(W_i)) = G(\varphi_i(W_i) \times \{0\})" /> である。<InlineMath math="\varphi_i(W_i) \times \{0\}" /> は、超平面 <InlineMath math="\mathbb{R}^m \times \{0\}" /> の部分集合なので、Example 1.2-1 (2) と Lemma 1.2-1 (1) より測度ゼロである。Lemma 1.2-2 より、その像 <InlineMath math="\psi(F(W_i))" /> は測度ゼロである。Lemma 1.2-1 (1) より、可算和 <InlineMath math="\psi(F(M) \cap V)" /> も測度ゼロである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">サードの定理の証明の核心は、次元についての帰納法です。そこでは、「ほとんどすべての切断（スライス）が測度ゼロならば、全体も測度ゼロである」という、フビニの定理の測度ゼロ版が必要になります。コンパクト集合に対する、初等的な証明を与えます。</p>

            <ContentBox type="lemma" title="Lemma 1.2-4 (スライスによる測度ゼロの判定)">
                <p><InlineMath math="n \ge 2" /> とし、<InlineMath math="K \subset \mathbb{R}^n = \mathbb{R} \times \mathbb{R}^{n-1}" /> をコンパクト集合とする。各 <InlineMath math="t \in \mathbb{R}" /> について、スライス <InlineMath math="K_t = \{x' \in \mathbb{R}^{n-1} : (t, x') \in K\}" /> が <InlineMath math="\mathbb{R}^{n-1}" /> で測度ゼロならば、<InlineMath math="K" /> は <InlineMath math="\mathbb{R}^n" /> で測度ゼロである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varepsilon > 0" /> とする。<InlineMath math="t \in \mathbb{R}" /> を固定する。<InlineMath math="K_t" /> はコンパクトで測度ゼロなので、Lemma 1.2-1 (3) の証明と同様に、辺を少し伸ばして開直方体にすることで、有限個の開直方体 <InlineMath math="Q_1, \ldots, Q_r" /> で、<InlineMath math="\displaystyle K_t \subset B_t := \bigcup_i Q_i" /> かつ <InlineMath math="\displaystyle \sum_i \mathrm{vol}(Q_i) < \varepsilon" /> となるものがとれる。</p>
                <p>主張：<InlineMath math="t" /> の開区間近傍 <InlineMath math="I_t" /> で、すべての <InlineMath math="t' \in I_t" /> について <InlineMath math="K_{t'} \subset B_t" /> となるものがある。そうでなければ、<InlineMath math="t_k \to t" /> と <InlineMath math="x_k \in K_{t_k} \setminus B_t" /> がとれる。<InlineMath math="(t_k, x_k) \in K" /> で <InlineMath math="K" /> はコンパクトなので、部分列で <InlineMath math="(t_k, x_k) \to (t, x) \in K" /> となる。<InlineMath math="x \in K_t \subset B_t" /> であるが、<InlineMath math="x_k \notin B_t" /> で、<InlineMath math="\mathbb{R}^{n-1} \setminus B_t" /> は閉集合なので、<InlineMath math="x \notin B_t" /> となり、矛盾する。</p>
                <p><InlineMath math="K" /> を <InlineMath math="t" /> 軸へ射影した像は有界なので、閉区間 <InlineMath math="[a, b]" /> に含まれる。<InlineMath math="[a, b]" /> は、開区間 <InlineMath math="I_t" />（<InlineMath math="t \in [a, b]" />）で覆われ、ルベーグ数 <InlineMath math="\lambda > 0" /> が存在する。<InlineMath math="[a, b]" /> を、長さが <InlineMath math="\lambda" /> 未満の有限個の閉区間 <InlineMath math="J_1, \ldots, J_N" /> に分割すると、各 <InlineMath math="J_l" /> は、ある <InlineMath math="I_{t_l}" /> に含まれる。したがって、<InlineMath math="K \cap (J_l \times \mathbb{R}^{n-1}) \subset J_l \times B_{t_l}" /> で、右辺は、体積の総和が <InlineMath math="|J_l| \varepsilon" /> 未満の有限個の直方体の和集合である。全体では、体積の総和が <InlineMath math="\displaystyle \sum_l |J_l| \varepsilon = (b - a)\varepsilon" /> 以下の有限個の直方体で <InlineMath math="K" /> を覆える。<InlineMath math="\varepsilon" /> は任意なので、<InlineMath math="K" /> は測度ゼロである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サードの定理の証明</h2>

            <p className="leading-relaxed">準備が整ったので、サードの定理を述べて証明します。証明は、ミルナーの方針（微分の高階の消え方で臨界点を分けて、次元の帰納法を使う）に従います。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (サードの定理)">
                <p><InlineMath math="f : M \to N" /> を、滑らかな多様体の間の滑らかな写像とする。このとき、臨界値の集合 <InlineMath math="f(\mathrm{Crit}(f))" /> は、<InlineMath math="N" /> の測度ゼロの部分集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>局所化。</b> <InlineMath math="M, N" /> は第二可算なので、可算個のチャートで覆われる。チャートによる座標表示で、臨界点と臨界値は保たれるので、次の主張に帰着する：<InlineMath math="U \subset \mathbb{R}^m" /> が開集合で <InlineMath math="f : U \to \mathbb{R}^n" /> が滑らかなとき、<InlineMath math="f(\mathrm{Crit}(f))" /> は測度ゼロである（Lemma 1.2-1 (1)）。</p>
                <p>この主張を、<InlineMath math="m" /> についての帰納法で示す。<InlineMath math="n = 0" /> のときは臨界点がない。<InlineMath math="m < n" /> のときは、Lemma 1.2-3 より <InlineMath math="f(U)" /> 自身が測度ゼロである。したがって、<InlineMath math="m \ge n \ge 1" /> とし、次元 <InlineMath math="m - 1" /> の定義域については、任意の <InlineMath math="n" /> で主張が成り立つと仮定する。</p>
                <p><InlineMath math="C = \mathrm{Crit}(f)" /> とし、<InlineMath math="k \ge 1" /> について、<InlineMath math="f" /> のすべての成分の <InlineMath math="k" /> 階以下のすべての偏導関数が消える点の集合を <InlineMath math="C_k" /> とする。<InlineMath math="C \supset C_1 \supset C_2 \supset \cdots" /> で、すべて閉集合である。<InlineMath math="f(C)" /> が測度ゼロであることを、次の3つに分けて示す。</p>
                <p><b>ステップ1：<InlineMath math="f(C \setminus C_1)" /> は測度ゼロ。</b> <InlineMath math="n = 1" /> のときは、<InlineMath math="df = 0" /> が <InlineMath math="C_1" /> の条件なので <InlineMath math="C = C_1" /> で、示すことはない。<InlineMath math="n \ge 2" /> とする。<InlineMath math="x \in C \setminus C_1" /> について、ある1階偏導関数 <InlineMath math="\partial f_i / \partial x_j" /> が <InlineMath math="x" /> で <InlineMath math="0" /> でない。座標を並べ替えて、<InlineMath math="i = j = 1" /> とする。<InlineMath math="h(y) = (f_1(y), y_2, \ldots, y_m)" /> のヤコビ行列は <InlineMath math="x" /> で正則なので、逆関数定理により <InlineMath math="x" /> の開近傍 <InlineMath math="V" /> から開集合 <InlineMath math="V'" /> への微分同相 <InlineMath math="h : V \to V'" /> になる。<InlineMath math="g = f \circ h^{-1} : V' \to \mathbb{R}^n" /> とおくと、<InlineMath math="(t, y) \in V'" /> について、次のように書ける。</p>
                <BlockMath math="g(t, y) = (t,\ g^t(y)), \qquad g^t(y) \in \mathbb{R}^{n-1}" />
                <p>ヤコビ行列は <InlineMath math="Dg(t, y) = \begin{pmatrix} 1 & 0 \\ * & Dg^t(y) \end{pmatrix}" /> の形をしているので、<InlineMath math="Dg(t, y)" /> が全射であることと、<InlineMath math="Dg^t(y)" /> が全射であることは同値である。よって、<InlineMath math="\mathrm{Crit}(g) = h(C \cap V)" /> の点 <InlineMath math="(t, y)" /> では、<InlineMath math="y" /> は <InlineMath math="g^t" /> の臨界点である。<InlineMath math="g^t" /> の定義域は <InlineMath math="\mathbb{R}^{m-1}" /> の開集合なので、帰納法の仮定より、<InlineMath math="g^t(\mathrm{Crit}(g^t))" /> は <InlineMath math="\mathbb{R}^{n-1}" /> で測度ゼロである。すなわち、<InlineMath math="g(\mathrm{Crit}(g))" /> の <InlineMath math="\{t\} \times \mathbb{R}^{n-1}" /> による切り口は、すべての <InlineMath math="t" /> で測度ゼロである。<InlineMath math="V'" /> は、可算個のコンパクト立方体 <InlineMath math="L_p" /> の和集合で、<InlineMath math="\mathrm{Crit}(g)" /> は <InlineMath math="V'" /> で閉なので、<InlineMath math="g(\mathrm{Crit}(g) \cap L_p)" /> はコンパクトで、そのスライスは測度ゼロである。Lemma 1.2-4 より、これは測度ゼロで、したがって <InlineMath math="f(C \cap V) = g(\mathrm{Crit}(g))" /> も測度ゼロである。<InlineMath math="C \setminus C_1" /> は、可算個のこのような <InlineMath math="V" /> で覆われるので、<InlineMath math="f(C \setminus C_1)" /> は測度ゼロである。</p>
                <p><b>ステップ2：<InlineMath math="k \ge 1" /> について、<InlineMath math="f(C_k \setminus C_{k+1})" /> は測度ゼロ。</b> <InlineMath math="x \in C_k \setminus C_{k+1}" /> について、ある成分 <InlineMath math="f_i" /> のある <InlineMath math="(k+1)" /> 階偏導関数が <InlineMath math="x" /> で <InlineMath math="0" /> でない。それを、<InlineMath math="w = \partial^k f_i / \partial x_{j_2} \cdots \partial x_{j_{k+1}}" /> の <InlineMath math="x_{j_1}" /> による偏導関数としてとる。<InlineMath math="x \in C_k" /> と <InlineMath math="k \ge 1" /> より <InlineMath math="w(x) = 0" /> で、<InlineMath math="\partial w / \partial x_{j_1}(x) \ne 0" /> である。座標を並べ替えて <InlineMath math="j_1 = 1" /> とし、<InlineMath math="h(y) = (w(y), y_2, \ldots, y_m)" /> を考えると、<InlineMath math="x" /> の近傍 <InlineMath math="V" /> から開集合 <InlineMath math="V'" /> への微分同相になる。<InlineMath math="C_k \cap V" /> では <InlineMath math="w = 0" /> なので、<InlineMath math="h(C_k \cap V) \subset \{0\} \times \mathbb{R}^{m-1}" /> である。<InlineMath math="g = f \circ h^{-1}" /> と、その制限 <InlineMath math="\bar{g} : V'_0 = \{y : (0, y) \in V'\} \to \mathbb{R}^n" /> を考える。<InlineMath math="y \in C_k \cap V" /> では <InlineMath math="Df(y) = 0" /> なので、<InlineMath math="Dg(h(y)) = 0" /> で、<InlineMath math="n \ge 1" /> より、<InlineMath math="h(y)" /> は <InlineMath math="\bar{g}" /> の臨界点である。したがって、<InlineMath math="f(C_k \cap V) \subset \bar{g}(\mathrm{Crit}(\bar{g}))" /> である。<InlineMath math="\bar{g}" /> の定義域は <InlineMath math="\mathbb{R}^{m-1}" /> の開集合なので、帰納法の仮定より右辺は測度ゼロである。可算個の <InlineMath math="V" /> で <InlineMath math="C_k \setminus C_{k+1}" /> を覆うことで、<InlineMath math="f(C_k \setminus C_{k+1})" /> が測度ゼロであることがわかる。</p>
                <p><b>ステップ3：<InlineMath math="k + 1 > m/n" /> ならば <InlineMath math="f(C_k)" /> は測度ゼロ。</b> <InlineMath math="I \subset U" /> を、1辺 <InlineMath math="\delta" /> のコンパクトな立方体とする。<InlineMath math="f" /> は <InlineMath math="C^{k+1}" /> 級なので、テイラーの定理により、<InlineMath math="I" /> と <InlineMath math="f" /> だけで決まる定数 <InlineMath math="a" /> があって、<InlineMath math="x \in C_k \cap I" /> と <InlineMath math="y \in I" /> に対し、次が成り立つ。</p>
                <BlockMath math="|f(y) - f(x)| \le a\, |y - x|^{k+1}" />
                <p>自然数 <InlineMath math="r" /> に対して、<InlineMath math="I" /> を、1辺 <InlineMath math="\delta / r" /> の <InlineMath math="r^m" /> 個の立方体に分割する。そのうち <InlineMath math="C_k" /> の点 <InlineMath math="x" /> を含むものの像は、<InlineMath math="f(x)" /> を中心とする半径 <InlineMath math="a (\sqrt{m}\, \delta / r)^{k+1}" /> の球に含まれ、したがって、<InlineMath math="b" /> を <InlineMath math="a, m, \delta, k" /> だけで決まる定数として、1辺 <InlineMath math="b\, r^{-(k+1)}" /> の立方体に含まれる。これらの体積の総和は、高々 <InlineMath math="r^m \cdot b^n r^{-n(k+1)} = b^n r^{m - n(k+1)}" /> である。<InlineMath math="m - n(k+1) < 0" /> なので、これは <InlineMath math="r \to \infty" /> で <InlineMath math="0" /> に近づく。したがって、<InlineMath math="f(C_k \cap I)" /> は測度ゼロで、<InlineMath math="U" /> を可算個のコンパクト立方体 <InlineMath math="I" /> で覆うことで、<InlineMath math="f(C_k)" /> が測度ゼロであることがわかる。</p>
                <p><b>結論。</b> <InlineMath math="K" /> を <InlineMath math="K + 1 > m/n" /> となる自然数とすると、<InlineMath math="C = (C \setminus C_1) \cup (C_1 \setminus C_2) \cup \cdots \cup (C_{K-1} \setminus C_K) \cup C_K" /> で、各部分の像は、ステップ1、2、3により測度ゼロである。Lemma 1.2-1 (1) より、<InlineMath math="f(C)" /> は測度ゼロである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な関数で、定理の内容を確かめておきましょう。</p>

            <ContentBox type="example" title="Example 1.2-3 (サードの定理の確認)">
                <p>(1) <InlineMath math="f(x) = x^3 - 3x" /> の臨界値は <InlineMath math="\{-2, 2\}" /> で、有限集合なので測度ゼロである（Example 1.1-2 (1)）。</p>
                <p>(2) 滑らかな関数 <InlineMath math="g(x) = e^{-1/x}\ (x > 0)" />、<InlineMath math="g(x) = 0\ (x \le 0)" /> は、臨界点の集合 <InlineMath math="(-\infty, 0]" /> が測度ゼロでない。しかし、臨界値の集合は <InlineMath math="\{0\}" /> のみで、測度ゼロである（Example 1.1-2 (2)）。サードの定理は、臨界点の集合ではなく、臨界値の集合についての主張である。</p>
                <p>(3) <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}" />、<InlineMath math="f(x, y) = x^2 - y^2" /> では、<InlineMath math="df = (2x, -2y)" /> が <InlineMath math="0" /> になるのは原点のみで、臨界値は <InlineMath math="0" /> のみである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">サードの定理の帰結</h2>

            <p className="leading-relaxed">サードの定理の最も基本的な帰結は、正則値が「たくさん」あることです。測度ゼロの集合は内点をもたない（Lemma 1.2-1 (3)）ので、正則値は稠密です。</p>

            <ContentBox type="corollary" title="Corollary 1.2-1 (正則値の稠密性)">
                <p>滑らかな写像 <InlineMath math="f : M \to N" /> について、正則値全体の集合は、<InlineMath math="N" /> で稠密である。さらに、測度ゼロの集合を除くすべての <InlineMath math="y \in N" /> について、<InlineMath math="f^{-1}(y)" /> は、空であるか、<InlineMath math="\dim M - \dim N" /> 次元の閉部分多様体である（<InlineMath math="\dim M \ge \dim N" /> のとき）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正則値の補集合は、Theorem 1.2-1 より測度ゼロである。<InlineMath math="N" /> の空でない開集合 <InlineMath math="W" /> が、臨界値だけからなるとすると、チャート <InlineMath math="(V, \psi)" /> で <InlineMath math="V \cap W \ne \emptyset" /> となるものについて、<InlineMath math="\psi(V \cap W)" /> は <InlineMath math="\mathbb{R}^n" /> の空でない開集合で、測度ゼロの集合の部分集合になる。これは Lemma 1.2-1 (3) に矛盾する。よって正則値は稠密である。後半は、正則値定理（4-6 多様体論 の Theorem 3.4-1）による。<InlineMath math="f^{-1}(y)" /> は、閉集合の逆像なので閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な例で、正則値の稠密性を確かめます。</p>

            <ContentBox type="example" title="Example 1.2-4 (一般のレベル集合)">
                <p>穴の軸が水平になるように置いたトーラス <InlineMath math="T^2 \subset \mathbb{R}^3" />（大半径 <InlineMath math="R" />、小半径 <InlineMath math="r" />、<InlineMath math="R > r" />）上の高さ関数 <InlineMath math="h(x, y, z) = z" /> では、臨界値は4つの高さ <InlineMath math="\pm(R + r)" />、<InlineMath math="\pm(R - r)" /> で、有限個である。それ以外の高さ <InlineMath math="c" /> では、<InlineMath math="h^{-1}(c)" /> は、空集合（<InlineMath math="|c| > R + r" />）であるか、<InlineMath math="1" /> 次元の閉部分多様体で、1つまたは2つの円周の非交和である。</p>
            </ContentBox>

            <p className="leading-relaxed">もう1つの帰結として、写像の像が「厚み」をもつならば、必ず正則点が存在することがわかります。これは、第5章で、全射な写像の逆像を調べるときに使います。</p>

            <ContentBox type="corollary" title="Corollary 1.2-2 (像が内点をもつ写像)">
                <p>滑らかな写像 <InlineMath math="f : M \to N" /> について、像 <InlineMath math="f(M)" /> が <InlineMath math="N" /> で空でない内点をもつならば、<InlineMath math="f" /> は正則点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が正則点をもたないとすると、<InlineMath math="\mathrm{Crit}(f) = M" /> で、<InlineMath math="f(M)" /> は臨界値の集合に等しく、Theorem 1.2-1 より測度ゼロである。一方、<InlineMath math="f(M)" /> は空でない開集合を含む。これは Lemma 1.2-1 (3) と、チャートによる移行（Corollary 1.2-1 の証明と同様）に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">像が内点をもたない例を確かめておきます。</p>

            <ContentBox type="example" title="Example 1.2-5 (像が内点をもたない例)">
                <p>(1) 定値写像 <InlineMath math="f : M \to N" /> の像は1点で、内点をもたない。実際、すべての点が臨界点である（<InlineMath math="\dim N \ge 1" /> のとき）。</p>
                <p>(2) <InlineMath math="f : \mathbb{R}^2 \to \mathbb{R}^2" />、<InlineMath math="f(x, y) = (x, 0)" /> の像は <InlineMath math="x" /> 軸で、内点をもたない。ヤコビ行列 <InlineMath math="\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" /> の階数は <InlineMath math="1" /> で、すべての点が臨界点である。これは Corollary 1.2-2 と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、定理の仮定について注意しておきます。</p>

            <ContentBox type="remark" title="微分可能性の仮定の必要性">
                <p>サードの定理では、写像が十分に何回も微分可能であることが本質的です。実際、<InlineMath math="C^k" /> 級の写像 <InlineMath math="\mathbb{R}^m \to \mathbb{R}^n" /> については、<InlineMath math="k \ge \max(m - n + 1, 1)" /> であれば結論が成り立ちます（証明のステップ3で使った高階微分の次数に対応します）。一方、ホイットニーは、<InlineMath math="C^1" /> 級の関数 <InlineMath math="\mathbb{R}^2 \to \mathbb{R}" /> で、臨界値の集合が区間を含む例を構成しました。これは <InlineMath math="k = 1 < m - n + 1 = 2" /> に当たります。したがって、微分トポロジーで扱う写像を滑らかな（<InlineMath math="C^\infty" /> 級）ものに限ることには、実質的な意味があります。</p>
            </ContentBox>

            <p className="leading-relaxed">次節からは、サードの定理を土台にして、部分多様体どうしの「一般の位置」の関係である横断性を調べます。以下に、本節の内容をまとめます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>測度ゼロの集合は、立方体による可算被覆で定義され、可算和と部分集合で閉じる。空でない開集合は測度ゼロでない。</li>
                    <li><InlineMath math="C^1" /> 写像は測度ゼロの集合を測度ゼロの集合に移す。したがって多様体上の測度ゼロが、チャートによらず定義される。</li>
                    <li>サードの定理：滑らかな写像の臨界値の集合は測度ゼロである。証明は、臨界点を高階微分の消え方で分け、次元の帰納法で行う。</li>
                    <li>正則値は稠密で、ほとんどすべての値の逆像は、部分多様体になる。像が内点をもつ写像は、正則点をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
