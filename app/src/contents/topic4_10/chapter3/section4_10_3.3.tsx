import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_3_1 } from '../figures/Figures';

export default function HandleDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクトな多様体 <InlineMath math="M" /> 上のモース関数 <InlineMath math="f" /> について、値 <InlineMath math="a" /> を、下から上へ動かしながら、「<InlineMath math="f" /> の値が <InlineMath math="a" /> 以下の部分」の形の変化を観察します。臨界値を通過しない間は、形は変わらず、臨界値を通過するときだけ、指数に応じた「ハンドル」が1つ貼り付きます。これによって、多様体は、ハンドルの貼り合わせとして組み立てられ、CW複体のホモトピー型をもつことがわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界値を通過しない場合</h2>

            <p className="leading-relaxed">以下、<InlineMath math="M" /> は境界のないコンパクトな <InlineMath math="n" /> 次元多様体、<InlineMath math="f : M \to \mathbb{R}" /> はモース関数とします。まず、下位集合を定義します。</p>

            <ContentBox type="definition" title="Definition 3.3-1 (下位集合)">
                <p>実数 <InlineMath math="a" /> に対し、次の集合を、<InlineMath math="f" /> の<b>下位集合</b>（sublevel set）という。</p>
                <BlockMath math="M^a = f^{-1}\bigl((-\infty, a]\bigr)" />
                <p><InlineMath math="a" /> が <InlineMath math="f" /> の正則値ならば、<InlineMath math="M^a" /> は、境界 <InlineMath math="f^{-1}(a)" /> をもつ、コンパクトな <InlineMath math="n" /> 次元多様体である（Theorem 1.3-1）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (トーラスの下位集合)">
                <p>立てて置いたトーラスの高さ関数 <InlineMath math="f = z" /> を考える（Example 3.2-4）。最下点の値を <InlineMath math="c_0" />、穴の下側の点の値を <InlineMath math="c_1" />、穴の上側の点の値を <InlineMath math="c_2" />、最上点の値を <InlineMath math="c_3" /> とする。<InlineMath math="c_0 < a < c_1" /> のとき、<InlineMath math="M^a" /> は円板、<InlineMath math="c_1 < a < c_2" /> のとき円筒、<InlineMath math="c_2 < a < c_3" /> のとき穴の開いたトーラス、<InlineMath math="a > c_3" /> のとき、トーラス全体 <InlineMath math="T^2" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.3-1" caption={<>トーラスの下位集合。</>}>
                <Fig3_3_1 />
            </Figure>

            <p className="leading-relaxed">臨界値を含まない区間では、下位集合の形は変わりません。証明では、<InlineMath math="f" /> の勾配に沿った流れを使います。</p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (臨界値のない区間)">
                <p><InlineMath math="a < b" /> とし、<InlineMath math="f^{-1}([a, b])" /> に <InlineMath math="f" /> の臨界点が含まれないとする。このとき、<InlineMath math="M^a" /> と <InlineMath math="M^b" /> は微分同相であり、さらに、<InlineMath math="M^a" /> は <InlineMath math="M^b" /> の変形レトラクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.5-2 より、<InlineMath math="M" /> にリーマン計量をとる。<InlineMath math="f^{-1}([a, b])" /> はコンパクトで、臨界点を含まない。臨界点の集合は閉集合なので、<InlineMath math="f^{-1}([a, b])" /> の開近傍 <InlineMath math="U" /> で、臨界点を含まないものがとれる。<InlineMath math="\rho : M \to [0, 1]" /> を、<InlineMath math="f^{-1}([a, b])" /> 上で <InlineMath math="1" />、<InlineMath math="U" /> の外で <InlineMath math="0" /> となる滑らかな関数とする（4-6 多様体論 の Corollary 1.5-1）。ベクトル場 <InlineMath math="X" /> を、次で定める。</p>
                <BlockMath math="X = \rho\, \frac{\nabla f}{|\nabla f|^2}" />
                <p><InlineMath math="X" /> は、<InlineMath math="U" /> の外で <InlineMath math="0" /> と定める。台がコンパクトなので、<InlineMath math="X" /> は、全域で定義される流れ <InlineMath math="\{\phi_t\}_{t \in \mathbb{R}}" /> をもつ。流れ線に沿って <InlineMath math="f" /> は次のように変化する。</p>
                <BlockMath math="\frac{d}{dt} f(\phi_t(x)) = df(X) = \rho(\phi_t(x)) \in [0, 1]" />
                <p>この値は、<InlineMath math="f(\phi_t(x)) \in [a, b]" /> である限り <InlineMath math="1" /> に等しい。<InlineMath math="\phi_{b-a}(M^a) = M^b" /> を示す。<InlineMath math="x \in M^a" /> ならば、<InlineMath math="f(\phi_t(x)) \le f(x) + t \le a + t" /> なので、<InlineMath math="t = b - a" /> で <InlineMath math="f(\phi_{b-a}(x)) \le b" /> である。逆に <InlineMath math="y \in M^b" /> とすると、<InlineMath math="s \mapsto f(\phi_{-s}(y))" /> は単調に減少し、値が <InlineMath math="[a, b]" /> にある間は、傾きが <InlineMath math="-1" /> である。したがって、<InlineMath math="s = b - a" /> では、<InlineMath math="f(\phi_{-(b-a)}(y)) \le a" /> となる。よって、<InlineMath math="\phi_{b-a}" /> は、<InlineMath math="M^a" /> から <InlineMath math="M^b" /> への微分同相である。</p>
                <p>変形レトラクトであることは、<InlineMath math="r_t(y) = \phi_{-t \cdot \tau(y)}(y)" /> による。ここで <InlineMath math="\tau(y) = \min\bigl(b - a,\ \max(f(y) - a, 0)\bigr)" /> とする。これは、<InlineMath math="M^b" /> を <InlineMath math="M^a" /> に流し込む、連続な変形である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の高さ関数で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 3.3-2 (球面の高さ関数)">
                <p><InlineMath math="S^n" /> の高さ関数 <InlineMath math="f = x_{n+1}" /> の臨界値は、<InlineMath math="\pm 1" /> である（Example 3.1-1）。したがって、<InlineMath math="-1 < a < b < 1" /> では、<InlineMath math="M^a" /> と <InlineMath math="M^b" /> は微分同相で、どちらも <InlineMath math="n" /> 次元の円板 <InlineMath math="D^n" /> に微分同相である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界値を通過する場合とハンドル</h2>

            <p className="leading-relaxed">臨界値を通過するときには、下位集合に、臨界点の指数に応じた胞体が貼り付きます。次の定義は、その貼り付け方を、多様体の枠内で表現したものです。</p>

            <ContentBox type="definition" title="Definition 3.3-2 (ハンドルの接着)">
                <p><InlineMath math="W" /> を、境界 <InlineMath math="\partial W" /> をもつ <InlineMath math="n" /> 次元多様体とする。<InlineMath math="0 \le \lambda \le n" /> とし、<InlineMath math="\varphi : S^{\lambda-1} \times D^{n-\lambda} \to \partial W" /> を埋め込みとする。次の空間を、<InlineMath math="W" /> に <b><InlineMath math="\lambda" /> ハンドル</b>（<InlineMath math="\lambda" />-handle）<InlineMath math="D^\lambda \times D^{n-\lambda}" /> を接着して得られる空間という。</p>
                <BlockMath math="W \cup_\varphi \bigl(D^\lambda \times D^{n-\lambda}\bigr)" />
                <p>ここで、<InlineMath math="D^\lambda \times D^{n-\lambda}" /> の部分 <InlineMath math="\partial D^\lambda \times D^{n-\lambda} = S^{\lambda-1} \times D^{n-\lambda}" /> を、<InlineMath math="\varphi" /> で <InlineMath math="W" /> の境界に貼り合わせる。<InlineMath math="D^\lambda \times \{0\}" /> を、ハンドルの<b>芯</b>（core）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (円周へのハンドルの接着)">
                <p><InlineMath math="n = 2" /> とし、<InlineMath math="W = D^2" /> に、1ハンドル <InlineMath math="D^1 \times D^1" /> を、<InlineMath math="\varphi : S^0 \times D^1 \to \partial D^2" />（円周上の2つの互いに素な弧）で接着すると、帯 <InlineMath math="D^1 \times D^1" /> の両端が円板の縁に付き、円環（向き付けられる場合）またはメビウスの帯（ねじって付けた場合）を得る。0ハンドルは、<InlineMath math="\varphi : S^{-1} \times D^n = \emptyset" /> となり、空集合に <InlineMath math="D^n" /> を付け加える操作に当たる。</p>
            </ContentBox>

            <p className="leading-relaxed">ハンドルは、芯の胞体 <InlineMath math="D^\lambda" /> を、ホモトピー型の観点から見ると、<InlineMath math="\lambda" /> 次元胞体の接着と同じです。次の定理が、モース理論の中心です。</p>

            <ContentBox type="theorem" title="Theorem 3.3-2 (臨界点とハンドル)">
                <p><InlineMath math="p" /> を、<InlineMath math="f" /> の、指数 <InlineMath math="\lambda" /> の臨界点で、<InlineMath math="f(p) = c" /> とし、<InlineMath math="f^{-1}([c - \varepsilon, c + \varepsilon])" /> が、<InlineMath math="p" /> のほかに臨界点を含まないような <InlineMath math="\varepsilon > 0" /> をとる。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="M^{c+\varepsilon}" /> は、<InlineMath math="M^{c-\varepsilon}" /> に <InlineMath math="\lambda" /> ハンドルを接着して得られる空間（辺の滑らかさを除いて）に微分同相である。</p>
                <p>(2) <InlineMath math="M^{c+\varepsilon}" /> は、<InlineMath math="M^{c-\varepsilon}" /> に、<InlineMath math="\lambda" /> 次元胞体 <InlineMath math="e^\lambda" /> を接着した空間 <InlineMath math="M^{c-\varepsilon} \cup e^\lambda" /> を、変形レトラクトとする。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Theorem 3.2-1 により、<InlineMath math="p" /> のまわりの座標 <InlineMath math="(x, y) \in \mathbb{R}^\lambda \times \mathbb{R}^{n-\lambda}" /> で、次の形になるものをとる。</p>
                <BlockMath math="f = c - |x|^2 + |y|^2" />
                <p><InlineMath math="\varepsilon" /> を十分小さくとり、座標の定義域が、閉球 <InlineMath math="\{|x|^2 + |y|^2 \le 2\varepsilon\}" /> を含むとする。胞体を <InlineMath math="e^\lambda = \{(x, 0) : |x|^2 \le \varepsilon\}" /> とおく。この胞体の境界 <InlineMath math="|x|^2 = \varepsilon" /> は、<InlineMath math="f = c - \varepsilon" /> の面上にあるので、<InlineMath math="M^{c-\varepsilon}" /> に含まれる。</p>
                <p>次の手順で進める。第1に、<InlineMath math="f" /> を、関数 <InlineMath math="F = f - \mu(|x|^2 + 2|y|^2)" />（<InlineMath math="\mu" /> は、原点の近傍で正、遠くで <InlineMath math="0" /> となる滑らかな関数）に取り替える。<InlineMath math="F" /> は、<InlineMath math="p" /> の近くで <InlineMath math="f" /> より小さく、臨界点は <InlineMath math="p" /> だけで、<InlineMath math="F^{-1}((-\infty, c - \varepsilon])" /> は、<InlineMath math="M^{c-\varepsilon} \cup H" />（<InlineMath math="H" /> は <InlineMath math="p" /> の近くの領域）になる。第2に、<InlineMath math="F^{-1}((-\infty, c-\varepsilon])" /> が、<InlineMath math="M^{c-\varepsilon} \cup e^\lambda" /> を変形レトラクトとすることを、<InlineMath math="H" /> の上の明示的な変形（<InlineMath math="y" /> 座標を縮める）で示す。第3に、<InlineMath math="F^{-1}((-\infty, c-\varepsilon])" /> と <InlineMath math="M^{c+\varepsilon}" /> が一致することを、Theorem 3.3-1 の流れの議論で示す。詳細は、モース理論の標準的な教科書を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスで、ハンドルが貼り付く様子を追います。</p>

            <ContentBox type="example" title="Example 3.3-4 (トーラスのハンドル分解)">
                <p>Example 3.3-1 のトーラスでは、4つの臨界点が、指数 <InlineMath math="0, 1, 1, 2" /> をもつ。<InlineMath math="c_0" /> を通過すると、0ハンドル（円板 <InlineMath math="D^2" />）が現れ、<InlineMath math="c_1" /> を通過すると、円板に1ハンドル（帯）が付いて円筒になる。次に、<InlineMath math="c_2" /> を通過すると、別の1ハンドルが付いて、穴の開いたトーラスになり、最後の <InlineMath math="c_3" /> で、2ハンドル（円板）が、残った穴を塞ぐ。したがって、トーラスは、0ハンドル1個、1ハンドル2個、2ハンドル1個で組み立てられ、これは、4-9 代数的トポロジー の Proposition 1.2-4 のトーラスの胞体分割 <InlineMath math="c_0 = 1, c_1 = 2, c_2 = 1" /> に対応する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ハンドル分解とCW複体</h2>

            <p className="leading-relaxed">Theorem 3.3-2 を、すべての臨界値について繰り返すには、1つの臨界値に臨界点が1つだけある、という状況が便利です。次の命題は、モース関数を少し動かして、これを実現します。</p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (臨界値を相異なるようにする)">
                <p>コンパクトな多様体上のモース関数 <InlineMath math="f" /> に対し、<InlineMath math="f" /> を任意に小さく摂動して、相異なる臨界点が相異なる臨界値をもつモース関数 <InlineMath math="\tilde{f}" /> が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>臨界点を <InlineMath math="p_1, \dots, p_m" /> とし、Proposition 3.1-1 により、互いに素な座標近傍 <InlineMath math="U_i \ni p_i" /> をとる。<InlineMath math="\beta_i : M \to [0, 1]" /> を、<InlineMath math="p_i" /> の近傍 <InlineMath math="V_i" /> で <InlineMath math="1" />、<InlineMath math="U_i" /> の外で <InlineMath math="0" /> となる滑らかな関数とする。<InlineMath math="U_i \setminus V_i" /> には臨界点がなく、その閉包上で <InlineMath math="|df|" /> は正の下限 <InlineMath math="\delta_i" /> をもつ（コンパクト性による）。<InlineMath math="\displaystyle \tilde{f} = f + \sum_i s_i \beta_i" /> とおき、<InlineMath math="s_i" /> を、<InlineMath math="|s_i| \cdot |d\beta_i| < \delta_i" /> を満たす範囲で、<InlineMath math="f(p_i) + s_i" /> が相異なるように選ぶ。すると、<InlineMath math="V_i" /> 内では <InlineMath math="\tilde{f} = f + s_i" /> なので、臨界点 <InlineMath math="p_i" /> は、そのまま非退化で、値が <InlineMath math="f(p_i) + s_i" /> に動く。<InlineMath math="U_i \setminus V_i" /> では <InlineMath math="d\tilde{f} \ne 0" /> であり、<InlineMath math="U_i" /> の外では <InlineMath math="\tilde{f} = f" /> なので、新しい臨界点は生じない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">摂動の様子を、具体的に見ます。</p>

            <ContentBox type="example" title="Example 3.3-5 (摂動による臨界値の分離)">
                <p>トーラス上のモース関数 <InlineMath math="f" /> が、2つの局所最大点 <InlineMath math="p_1, p_2" /> で、同じ値 <InlineMath math="f(p_1) = f(p_2)" /> をとるとする。<InlineMath math="p_2" /> の近傍で <InlineMath math="1" /> となる切断関数 <InlineMath math="\beta" /> と、小さな <InlineMath math="s > 0" /> に対し、<InlineMath math="f + s\beta" /> を考えると、<InlineMath math="p_2" /> での値だけが <InlineMath math="s" /> だけ増え、2つの臨界値は異なるようになる。</p>
            </ContentBox>

            <p className="leading-relaxed">以上を合わせて、多様体をハンドルの列として表せます。ホモトピー型の議論のために、接着写像のホモトピー類だけが、ホモトピー型を決めるという事実を使います。</p>

            <ContentBox type="lemma" title="Lemma 3.3-1 (接着空間のホモトピー型)">
                <p><InlineMath math="g : X \to X'" /> をホモトピー同値、<InlineMath math="\varphi : S^{\lambda-1} \to X" /> を連続写像とする。このとき、<InlineMath math="X \cup_\varphi e^\lambda" /> と <InlineMath math="X' \cup_{g \circ \varphi} e^\lambda" /> は、ホモトピー同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="g" /> は、<InlineMath math="g \cup \mathrm{id} : X \cup_\varphi e^\lambda \to X' \cup_{g\varphi} e^\lambda" /> を誘導する。ホモトピー逆写像 <InlineMath math="h : X' \to X" /> と、ホモトピー拡張性（<InlineMath math="(D^\lambda, S^{\lambda-1})" /> が CW 対であること）を使って、<InlineMath math="h" /> から、逆向きの写像とホモトピーを構成できる。詳細は、CW 複体の標準的な教科書を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題により、帰納法で、多様体全体のホモトピー型が決まります。</p>

            <ContentBox type="corollary" title="Corollary 3.3-1 (ハンドル分解とCW複体)">
                <p><InlineMath math="f" /> を、コンパクトな多様体 <InlineMath math="M" /> 上のモース関数とし、指数 <InlineMath math="\lambda" /> の臨界点の個数を <InlineMath math="c_\lambda" /> とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="M" /> は、指数 <InlineMath math="\lambda" /> のハンドルを <InlineMath math="c_\lambda" /> 個ずつ貼り合わせて得られる（ハンドル分解）。</p>
                <p>(2) <InlineMath math="M" /> は、<InlineMath math="\lambda" /> 次元胞体を <InlineMath math="c_\lambda" /> 個ずつもつ有限 CW 複体と、ホモトピー同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 3.3-1 により、臨界値が相異なるとしてよい。臨界値を、小さい順に <InlineMath math="v_1 < \cdots < v_m" /> とし、<InlineMath math="v_i" /> の間に正則値 <InlineMath math="a_0 < v_1 < a_1 < v_2 < \cdots < v_m < a_m" /> をとる。<InlineMath math="M^{a_0} = \emptyset" /> で、<InlineMath math="M^{a_m} = M" /> である。Theorem 3.3-1 より、<InlineMath math="M^{a_{i}}" /> の微分同相型は、<InlineMath math="v_i" /> の前後の正則値のとり方によらない。Theorem 3.3-2 (1) より、<InlineMath math="M^{a_i}" /> は、<InlineMath math="M^{a_{i-1}}" /> にハンドルを1つ接着して得られる。これを <InlineMath math="i = 1, \dots, m" /> の順に繰り返して、(1) を得る。</p>
                <p>(2) は帰納法で示す。<InlineMath math="M^{a_{i-1}}" /> が、有限 CW 複体 <InlineMath math="K_{i-1}" /> とホモトピー同値であるとする。Theorem 3.3-2 (2) と Lemma 3.3-1 により、<InlineMath math="M^{a_i}" /> は、<InlineMath math="K_{i-1}" /> に、<InlineMath math="\lambda_i" /> 次元胞体を、適当な接着写像（<InlineMath math="g \circ \varphi" /> を胞体近似で CW 複体の骨格に押し込んだもの）で接着した空間 <InlineMath math="K_i" /> と、ホモトピー同値である。以上を繰り返して、<InlineMath math="M = M^{a_m}" /> が、<InlineMath math="c_\lambda" /> 個ずつの <InlineMath math="\lambda" /> 次元胞体をもつ CW 複体にホモトピー同値であることを得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここまでの結果から、球面と射影平面のCW構造を読み取ります。</p>

            <ContentBox type="example" title="Example 3.3-6 (球面と射影平面のCW構造)">
                <p><InlineMath math="S^n" /> の高さ関数は、指数 <InlineMath math="0" /> と <InlineMath math="n" /> の臨界点をもつ（Example 3.1-1）ので、<InlineMath math="S^n" /> は、<InlineMath math="e^0 \cup e^n" /> の CW 構造をもつ。Example 3.1-3 の <InlineMath math="\mathbb{R}P^2" /> では、指数 <InlineMath math="0, 1, 2" /> の3つの臨界点から、<InlineMath math="e^0 \cup e^1 \cup e^2" /> の CW 構造を得る。これは、4-9 代数的トポロジー の Proposition 1.2-2 の、実射影空間の胞体分割と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ハンドル分解の位置づけを確認します。</p>

            <ContentBox type="remark" title="ハンドル分解の意味と限界">
                <p>ハンドル分解は、多様体を、基本的な部品（ハンドル）の貼り合わせとして見る方法で、単体分割や CW 構造よりも、微分構造との相性がよい点が特徴です。第6章では、ハンドル分解の変形（ハンドルの消去・入れ替え）が、h同境定理の証明の鍵になります。本節の定理 3.3-2 の証明は、概略のみを与えました。なお、Corollary 3.3-1 (2) は、ホモトピー型についての主張で、多様体としての微分同相型は、ハンドル分解（(1)）が決めます。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>臨界値を含まない区間では、下位集合 <InlineMath math="M^a" /> の微分同相型は変わらない（勾配に沿った流れ）。</li>
                    <li>指数 <InlineMath math="\lambda" /> の臨界点を通過すると、<InlineMath math="\lambda" /> ハンドルが接着され、ホモトピー型は <InlineMath math="\lambda" /> 次元胞体を接着したものになる。</li>
                    <li>したがって、モース関数から、ハンドル分解と、CW 複体のホモトピー型が得られる。臨界値は、摂動で相異なるようにできる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
