import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function SectionVolumeForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{R}^2" /> では、<InlineMath math="2" /> つのベクトルが張る平行四辺形の符号付き面積が行列式 <InlineMath math="v_1 w_2 - v_2 w_1" /> で与えられます。これは交代 <InlineMath math="2" /> 形式 <InlineMath math="e^1 \wedge e^2" /> の値でした（Example 4.4-2）。この節では、一般の <InlineMath math="n" /> 次元実ベクトル空間で、<InlineMath math="0" /> でない交代 <InlineMath math="n" /> 形式を「体積の測り方」として扱います。体積形式は向きを定め、線形写像による体積の変化は行列式で記述されます。引き続き <InlineMath math="V" /> を <InlineMath math="n" /> 次元実ベクトル空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体積形式の定義</h2>

            <p className="leading-relaxed">
                Theorem 4.2-1 と Theorem 4.4-1 より、交代 <InlineMath math="n" /> 形式の空間 <InlineMath math="\Lambda^n V^*" /> は <InlineMath math="1" /> 次元です。その <InlineMath math="0" /> でない元を体積形式と呼びます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (体積形式)">
                <p><InlineMath math="0" /> でない <InlineMath math="\Omega \in \Lambda^n V^*" />、すなわち <InlineMath math="0" /> でない交代 <InlineMath math="n" /> 形式を、<InlineMath math="V" /> の<b>体積形式（volume form）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.2-1 (<InlineMath math="\mathbb{R}^3" /> の体積形式)</span>}>
                <p><InlineMath math="\Omega = e^1 \wedge e^2 \wedge e^3" /> は <InlineMath math="\mathbb{R}^3" /> の体積形式で、Theorem 4.4-1 より <InlineMath math="\Omega(v_1, v_2, v_3) = \det(v_1, v_2, v_3)" />（<InlineMath math="v_j" /> を列に並べた行列の行列式）である。例えば</p>
                <BlockMath math="\begin{aligned} \Omega((1, 1, 0), (0, 1, 1), (1, 0, 1)) &= \det \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \\ &= 1 + 1 = 2 \end{aligned}" />
                <p>である（サラスの方法で、正の項は <InlineMath math="1 \cdot 1 \cdot 1" /> と <InlineMath math="1 \cdot 1 \cdot 1" />、負の項はすべて <InlineMath math="0" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                体積形式の値は、基底を取り替えると変換行列の行列式倍になります。また、体積形式は基底を判定する道具にもなります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (体積形式の基本性質)">
                <p><InlineMath math="\Omega" /> を <InlineMath math="V" /> の体積形式とする。</p>
                <p className="mt-2">(1) 基底 <InlineMath math="(v_i)" /> から <InlineMath math="(w_i)" /> への変換行列を <InlineMath math="P" /> とすると</p>
                <BlockMath math="\Omega(w_1, \ldots, w_n) = \det P \cdot \Omega(v_1, \ldots, v_n)" />
                <p>が成り立つ。</p>
                <p className="mt-2">(2) <InlineMath math="v_1, \ldots, v_n" /> が基底であることと <InlineMath math="\Omega(v_1, \ldots, v_n) \neq 0" /> は同値である。</p>
                <p className="mt-2">(3) 体積形式 <InlineMath math="\Omega'" /> は、ある <InlineMath math="c \neq 0" /> により <InlineMath math="\Omega' = c\,\Omega" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(v_i) = w_i" /> で定まる <InlineMath math="f \in \mathrm{End}(V)" /> の表現行列は <InlineMath math="P" /> である。Proposition 4.4-1 と Theorem 4.4-2 より</p>
                <BlockMath math="\begin{aligned} \Omega(w_1, \ldots, w_n) &= (f^*\Omega)(v_1, \ldots, v_n) \\ &= \det P \cdot \Omega(v_1, \ldots, v_n) \end{aligned}" />
                <p>である。</p>
                <p className="mt-2">(2) 一次従属なら <InlineMath math="\Omega(v_1, \ldots, v_n) = 0" /> である（Proposition 4.1-1）。逆に、ある基底 <InlineMath math="(v_i)" /> で <InlineMath math="\Omega(v_1, \ldots, v_n) = 0" /> とすると、(1) よりすべての基底で値は <InlineMath math="0" /> であり、一次従属な組でも <InlineMath math="0" /> なので、<InlineMath math="\Omega" /> は <InlineMath math="V^n" /> 全体で <InlineMath math="0" /> になり、<InlineMath math="\Omega \neq 0" /> に反する。</p>
                <p className="mt-2">(3) <InlineMath math="\dim \Lambda^n V^* = \binom{n}{n} = 1" />（Theorem 4.2-1）なので、<InlineMath math="\Omega' = c\,\Omega" /> となる <InlineMath math="c" /> があり、<InlineMath math="\Omega' \neq 0" /> より <InlineMath math="c \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">体積形式と向き</h2>

            <p className="leading-relaxed">
                体積形式を一つ選ぶと、「値が正になる基底」として向きが一つ決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-2 (体積形式の定める向き)">
                <p><InlineMath math="\Omega" /> を体積形式とする。</p>
                <BlockMath math="\Omega(v_1, \ldots, v_n) > 0" />
                <p>を満たす基底 <InlineMath math="(v_i)" /> の全体は、向きの同値類の一つである。これを <InlineMath math="\Omega" /> の定める向きという。体積形式 <InlineMath math="\Omega' = c\,\Omega" /> が <InlineMath math="\Omega" /> と同じ向きを定めることと <InlineMath math="c > 0" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の基底 <InlineMath math="(v_i)" /> について <InlineMath math="\Omega(v_1, \ldots, v_n) \neq 0" /> であり（Proposition 5.2-1 (2)）、値が負なら <InlineMath math="(-v_1, v_2, \ldots, v_n)" /> で値が正になる。よって値が正の基底は存在する。それを <InlineMath math="(v_i)" /> とすると、任意の基底 <InlineMath math="(w_i)" /> について Proposition 5.2-1 (1) より <InlineMath math="\Omega(w_1, \ldots, w_n)" /> と <InlineMath math="\det P" /> は同符号である。したがって <InlineMath math="(w_i)" /> で値が正であることと、<InlineMath math="(w_i)" /> が <InlineMath math="(v_i)" /> と同じ向きであることは同値である。後半は <InlineMath math="\Omega'(v_1, \ldots, v_n) = c\,\Omega(v_1, \ldots, v_n)" /> の符号を比べればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                符号を逆にした体積形式は、逆の向きを定めます。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (逆の向きを定める体積形式)">
                <p><InlineMath math="\mathbb{R}^2" /> の体積形式 <InlineMath math="\Omega = -e^1 \wedge e^2" /> を考える。</p>
                <BlockMath math="\Omega(e_2, e_1) = -\det \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = 1 > 0" />
                <p>なので、<InlineMath math="(e_2, e_1)" /> は <InlineMath math="\Omega" /> の定める向きの正の基底である。一方 <InlineMath math="\Omega(e_1, e_2) = -1 < 0" /> なので、<InlineMath math="\Omega" /> は標準的な向きと逆の向きを定める。これは <InlineMath math="c = -1 < 0" /> とした Proposition 5.2-2 の例である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平行体の体積と変換則</h2>

            <p className="leading-relaxed">
                体積形式を一つ固定すると、ベクトルの組が張る平行体の体積を定義できます。
            </p>

            <ContentBox type="definition" title="Definition 5.2-2 (平行体と体積)">
                <p><InlineMath math="v_1, \ldots, v_n \in V" /> に対し、集合</p>
                <BlockMath math="\Bigl\{ \sum_{i = 1}^{n} t_i v_i \Bigm| 0 \leq t_i \leq 1 \Bigr\}" />
                <p>を <InlineMath math="v_1, \ldots, v_n" /> の張る<b>平行体（parallelepiped）</b>という。体積形式 <InlineMath math="\Omega" /> を固定し、<InlineMath math="\Omega(v_1, \ldots, v_n)" /> をこの平行体の<b>符号付き体積（signed volume）</b>、その絶対値 <InlineMath math="|\Omega(v_1, \ldots, v_n)|" /> を<b>体積（volume）</b>という。<InlineMath math="n = 2" /> のときは面積という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (平行四辺形の面積)">
                <p><InlineMath math="\mathbb{R}^2" /> で <InlineMath math="\Omega = e^1 \wedge e^2" /> とし、<InlineMath math="v = (3, 1)" />、<InlineMath math="w = (1, 2)" /> の張る平行四辺形を考える。</p>
                <BlockMath math="\Omega(v, w) = 3 \cdot 2 - 1 \cdot 1 = 5" />
                <p>なので、面積は <InlineMath math="5" /> である。検算として、<InlineMath math="v, w" /> を辺とする平行四辺形を囲む <InlineMath math="4 \times 3" /> の長方形（面積 <InlineMath math="12" />）から、<InlineMath math="4" /> つの直角三角形（面積 <InlineMath math="\tfrac{3}{2}" /> が <InlineMath math="2" /> つと <InlineMath math="1" /> が <InlineMath math="2" /> つで計 <InlineMath math="5" />）と <InlineMath math="2" /> つの <InlineMath math="1 \times 1" /> の正方形（面積 <InlineMath math="2" />）を除くと、<InlineMath math="12 - 5 - 2 = 5" /> となり一致する。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<><InlineMath math="v=(3,1),\,w=(1,2)" /> の張る平行四辺形の面積。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">
                線形写像で平行体を移すと、体積は行列式の絶対値倍になります。これは Theorem 4.4-2 の言い換えです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (体積の変換則)">
                <p><InlineMath math="\Omega" /> を体積形式、<InlineMath math="f \in \mathrm{End}(V)" /> とすると、任意の <InlineMath math="v_1, \ldots, v_n" /> について</p>
                <BlockMath math="\Omega(f(v_1), \ldots, f(v_n)) = \det f \cdot \Omega(v_1, \ldots, v_n)" />
                <p>が成り立つ。したがって、<InlineMath math="f" /> は平行体の体積を <InlineMath math="|\det f|" /> 倍する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.4-1 より左辺は <InlineMath math="(f^*\Omega)(v_1, \ldots, v_n)" /> であり、Theorem 4.4-2 より <InlineMath math="f^*\Omega = \det f \cdot \Omega" /> である。両辺の絶対値をとれば後半が従う。また <InlineMath math="f" /> は <InlineMath math="v_1, \ldots, v_n" /> の張る平行体を <InlineMath math="f(v_1), \ldots, f(v_n)" /> の張る平行体に移す（<InlineMath math="\displaystyle f\Bigl(\sum_i t_i v_i\Bigr) = \sum_i t_i f(v_i)" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 5.2-1 の倍率 <InlineMath math="|\det f|" /> は、体積形式の選び方によりません。具体的な変換で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (変換による面積の変化)">
                <p><InlineMath math="\mathbb{R}^2" /> で <InlineMath math="\Omega = e^1 \wedge e^2" /> とし、単位正方形（<InlineMath math="e_1, e_2" /> の張る平行四辺形、面積 <InlineMath math="1" />）の像を考える。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{diag}(2, 3)" /> は単位正方形を <InlineMath math="2e_1, 3e_2" /> の張る長方形に移し、面積は <InlineMath math="\Omega(2e_1, 3e_2) = 6 = \det \mathrm{diag}(2, 3)" /> である。</p>
                <p className="mt-2">(2) せん断 <InlineMath math="\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> は単位正方形を <InlineMath math="e_1, e_1 + e_2" /> の張る平行四辺形に移し、面積は <InlineMath math="\Omega(e_1, e_1 + e_2) = 1 \cdot 1 - 0 \cdot 1 = 1" /> である。行列式が <InlineMath math="1" /> なので面積は変わらない。形がゆがんでも、底辺と高さが変わらないことに対応する。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<>単位正方形（灰）の像。</>}>
                <Fig5_2_2 />
            </Figure>

            <p className="leading-relaxed">
                体積の変換則は、解析学の基本的な公式の線形版です。
            </p>

            <ContentBox type="remark" title="重積分の変数変換との関係">
                <p>重積分の変数変換公式</p>
                <BlockMath math="\int_{\Phi(D)} g(y)\, dy = \int_D g(\Phi(x))\, |\det J_\Phi(x)|\, dx" />
                <p>に現れる <InlineMath math="|\det J_\Phi|" /> は、Theorem 5.2-1 の局所版です。滑らかな写像 <InlineMath math="\Phi" /> は各点の近くでヤコビ行列 <InlineMath math="J_\Phi(x)" /> による線形写像で近似され、微小な平行体の体積は <InlineMath math="|\det J_\Phi(x)|" /> 倍されます。また、ルベーグ測度 <InlineMath math="\mu" /> が可逆な線形変換 <InlineMath math="T" /> で <InlineMath math="\mu(T(E)) = |\det T|\, \mu(E)" /> と変化すること（測度論）も、同じ事実を測度論の言葉で述べたものです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「体積形式」を学びました。大切な点を次に整理します。続く §5.3 では「内積空間の体積」に進みます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体積形式は <InlineMath math="0" /> でない交代 <InlineMath math="n" /> 形式であり、<InlineMath math="\Lambda^n V^*" /> が <InlineMath math="1" /> 次元なので、<InlineMath math="2" /> つの体積形式は <InlineMath math="0" /> でない定数倍の違いしかない。</li>
                    <li>基底の変換で値は <InlineMath math="\det P" /> 倍になり、値が <InlineMath math="0" /> でないことと基底であることは同値である。</li>
                    <li>体積形式は「値が正になる基底」として向きを定め、<InlineMath math="c\,\Omega" /> は <InlineMath math="c > 0" /> のときに限り同じ向きを定める。</li>
                    <li>平行体の体積は <InlineMath math="|\Omega(v_1, \ldots, v_n)|" /> で、線形写像 <InlineMath math="f" /> は体積を <InlineMath math="|\det f|" /> 倍する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
