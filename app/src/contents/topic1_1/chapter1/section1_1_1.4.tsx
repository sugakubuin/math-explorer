import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_4_1, Fig1_4_2 } from '../figures/Figures';

export default function VectorCauchySchwarz() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                §1.3 で導入した内積とノルムの間には、非常に重要な不等式が成り立ちます。
                これを<strong>コーシー＝シュワルツの不等式</strong>といいます。
                この不等式は、ベクトル解析だけでなく、解析学や確率論など数学の広範な分野で基礎となる定理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 コーシー＝シュワルツの不等式
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー＝シュワルツの不等式</h2>

            {/* Theorem 1.4-1 */}
            <p className="leading-relaxed">内積を使って角度を定めようとすると、<InlineMath math="\mathbf{a} \cdot \mathbf{b}" /> をノルムの積で割った値が、<InlineMath math="-1" /> 以上 <InlineMath math="1" /> 以下に収まる必要があります。2次元や3次元では図から当然に見えますが、一般の <InlineMath math="n" /> 次元では証明しなければなりません。それを保証するのが次の定理です。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 （コーシー＝シュワルツの不等式）">
                <p>
                    任意の <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> に対し、次の不等式が成り立つ。
                </p>
                <BlockMath math="|\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\| \|\mathbf{b}\|" />
                <p>
                    等号が成立するのは、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> が<strong>平行</strong>（一方が他方の実数倍）であるときに限る。
                    すなわち、ある実数 <InlineMath math="k" /> が存在して <InlineMath math="\mathbf{b} = k\mathbf{a}" /> または <InlineMath math="\mathbf{a} = k\mathbf{b}" /> となるときである。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    任意の <InlineMath math="t \in \mathbb{R}" /> に対して、
                    <InlineMath math="\|\mathbf{a} + t\mathbf{b}\|^2 \geq 0" /> が成り立つことを利用する。
                    （<InlineMath math="\mathbf{b} = \mathbf{0}" /> のときは両辺がともに <InlineMath math="0" /> で、等号が成り立つ。このとき <InlineMath math="\mathbf{b} = 0\mathbf{a}" /> なので平行でもある。以下 <InlineMath math="\mathbf{b} \neq \mathbf{0}" /> とする）
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \|\mathbf{a} + t\mathbf{b}\|^2
                    &= (\mathbf{a} + t\mathbf{b}) \cdot (\mathbf{a} + t\mathbf{b}) \\
                    &= \|\mathbf{a}\|^2 + 2t(\mathbf{a} \cdot \mathbf{b}) + t^2\|\mathbf{b}\|^2 \\
                    &\geq 0
                    \end{aligned}
                " />
                <p>
                    右辺は <InlineMath math="t" /> の2次式で、<InlineMath math="t^2" /> の係数 <InlineMath math="\|\mathbf{b}\|^2" /> は正である。
                    これがすべての実数 <InlineMath math="t" /> で <InlineMath math="0" /> 以上であるためには、判別式 <InlineMath math="D" /> が <InlineMath math="0" /> 以下でなければならない。
                </p>
                <BlockMath math="
                    D/4 = (\mathbf{a} \cdot \mathbf{b})^2 - \|\mathbf{a}\|^2 \|\mathbf{b}\|^2 \leq 0
                " />
                <p>よって <InlineMath math="(\mathbf{a} \cdot \mathbf{b})^2 \leq \|\mathbf{a}\|^2 \|\mathbf{b}\|^2" /> であり、両辺の <InlineMath math="0" /> 以上の平方根をとって不等式を得る。</p>
                <p>
                    等号条件を調べる。等号が成り立つことは <InlineMath math="D = 0" /> と同値であり、それは2次式がある実数 <InlineMath math="t_0" /> で値 <InlineMath math="0" /> をとることと同値である。
                    <InlineMath math="\|\mathbf{a} + t_0\mathbf{b}\|^2 = 0" /> は、Proposition 1.3-2 より <InlineMath math="\mathbf{a} = -t_0\mathbf{b}" /> と同値である。
                    よって等号が成り立つならば <InlineMath math="\mathbf{a}" /> は <InlineMath math="\mathbf{b}" /> の実数倍である。
                    逆に <InlineMath math="\mathbf{a} = k\mathbf{b}" /> ならば <InlineMath math="t_0 = -k" /> で2次式が <InlineMath math="0" /> になるので <InlineMath math="D = 0" /> となり、等号が成り立つ。
                    <InlineMath math="\mathbf{b} = k\mathbf{a}" />（<InlineMath math="k \neq 0" />）の場合は <InlineMath math="\mathbf{a} = k^{-1}\mathbf{b}" /> なので同じである。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この不等式によって、零でないベクトル <InlineMath math="\mathbf{a}, \mathbf{b}" /> に対する分数 <InlineMath math="\mathbf{a} \cdot \mathbf{b} / (\|\mathbf{a}\|\,\|\mathbf{b}\|)" /> が、必ず <InlineMath math="-1" /> 以上 <InlineMath math="1" /> 以下に入ることがわかりました。
            </p>

            <ContentBox type="remark" title="なす角との関係">
                <p>
                    前節で見た <InlineMath math="\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\| \|\mathbf{b}\| \cos\theta" /> を思い出せば、
                    この不等式は <InlineMath math="|\cos\theta| \leq 1" /> という事実に対応しています。
                    コーシー＝シュワルツの不等式は、<InlineMath math="\mathbb{R}^n" /> において「なす角」を定義するための論理的な支柱でもあります。
                    実際、<InlineMath math="n \geq 4" /> の零でないベクトルについては、<InlineMath math="\cos\theta = \mathbf{a} \cdot \mathbf{b} / (\|\mathbf{a}\|\,\|\mathbf{b}\|)" /> をみたす <InlineMath math="\theta" />（<InlineMath math="0 \leq \theta \leq \pi" />）を、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> のなす角と定めます。
                    この定理があるので、そのような <InlineMath math="\theta" /> がちょうど1つ存在します。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 三角不等式
            ────────────────────────────── */}
            <p className="leading-relaxed">証明では、<InlineMath math="t" /> の2次式が負にならないことから、判別式の条件を取り出しました。内積の性質だけを使っていて、成分の個数には依存していません。同じ論法は、内積をもつもっと一般の空間でもそのまま通用します。次に、この不等式から長さについての性質を導きます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">三角不等式</h2>

            <p>
                ベクトルの「長さ」に関する基本的な性質として、もう一つ重要なのが<strong>三角不等式</strong>です。
                「寄り道をするより真っ直ぐ行ったほうが近い」という直感的な事実を表しています。
            </p>

            {/* Theorem 1.4-2 */}
            <ContentBox type="theorem" title="Theorem 1.4-2 （三角不等式）">
                <p>
                    任意の <InlineMath math="\mathbf{a}, \mathbf{b} \in \mathbb{R}^n" /> に対し、次の不等式が成り立つ。
                </p>
                <BlockMath math="\|\mathbf{a} + \mathbf{b}\| \leq \|\mathbf{a}\| + \|\mathbf{b}\|" />
                <p>
                    等号が成立するのは、<InlineMath math="\mathbf{a}" /> と <InlineMath math="\mathbf{b}" /> が<strong>同じ向き</strong>のとき（一方が他方の非負の実数倍）に限る。
                </p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両辺ともに <InlineMath math="0" /> 以上なので、2乗して比較すればよい。</p>
                <BlockMath math="
                    \begin{aligned}
                    \|\mathbf{a} + \mathbf{b}\|^2 &= (\mathbf{a} + \mathbf{b}) \cdot (\mathbf{a} + \mathbf{b}) \\
                    &= \|\mathbf{a}\|^2 + 2(\mathbf{a} \cdot \mathbf{b}) + \|\mathbf{b}\|^2
                    \end{aligned}
                " />
                <p>ここでコーシー＝シュワルツの不等式 <InlineMath math="\mathbf{a} \cdot \mathbf{b} \leq |\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\|\|\mathbf{b}\|" /> を用いると、</p>
                <BlockMath math="
                    \begin{aligned}
                    \|\mathbf{a}\|^2 + 2(\mathbf{a} \cdot \mathbf{b}) + \|\mathbf{b}\|^2
                    &\leq \|\mathbf{a}\|^2 + 2\|\mathbf{a}\|\|\mathbf{b}\| + \|\mathbf{b}\|^2 \\
                    &= (\|\mathbf{a}\| + \|\mathbf{b}\|)^2
                    \end{aligned}
                " />
                <p>したがって <InlineMath math="\|\mathbf{a} + \mathbf{b}\|^2 \leq (\|\mathbf{a}\| + \|\mathbf{b}\|)^2" /> となり、不等式が得られる。</p>
                <p>
                    等号が成り立つのは、上の評価で <InlineMath math="\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|" /> となるときである。
                    <InlineMath math="\mathbf{a} = \mathbf{0}" /> なら、これは常に成り立ち、<InlineMath math="\mathbf{a} = 0\mathbf{b}" /> は <InlineMath math="\mathbf{b}" /> の非負の実数倍である。
                    <InlineMath math="\mathbf{a} \neq \mathbf{0}" /> のときは、<InlineMath math="\mathbf{a} \cdot \mathbf{b} \leq |\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\|\,\|\mathbf{b}\|" /> の両方で等号が成り立つので、Theorem 1.4-1 の等号条件から<InlineMath math="\mathbf{b} = k\mathbf{a}" /> と書ける。
                    すると <InlineMath math="\mathbf{a} \cdot \mathbf{b} = k\|\mathbf{a}\|^2" />、<InlineMath math="\|\mathbf{a}\|\,\|\mathbf{b}\| = |k|\,\|\mathbf{a}\|^2" /> なので、等式は <InlineMath math="k = |k|" />、すなわち <InlineMath math="k \geq 0" /> と同値である。
                    逆に <InlineMath math="\mathbf{b} = k\mathbf{a}" />（<InlineMath math="k \geq 0" />）なら、この計算を逆にたどって等号が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<>三角不等式。2辺の長さの和 <InlineMath math="\|\mathbf{a}\|+\|\mathbf{b}\|" /> は、残りの1辺の長さ <InlineMath math="\|\mathbf{a}+\mathbf{b}\|" /> 以上である。</>}>
                <Fig1_4_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 一次独立と一次従属
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">一次独立と一次従属</h2>

            <p>
                最後に、ベクトルを扱う上で最も重要な概念の一つである「一次独立」について学びます。
                これは、ベクトルの組が「冗長であるかどうか」を表す概念です。
            </p>
            <p>
                ベクトル <InlineMath math="\mathbf{v}_1, \dots, \mathbf{v}_k" /> と実数 <InlineMath math="c_1, \dots, c_k" /> から作った式 <InlineMath math="c_1 \mathbf{v}_1 + \dots + c_k \mathbf{v}_k" /> を、
                <InlineMath math="\mathbf{v}_1, \dots, \mathbf{v}_k" /> の<strong>一次結合</strong>（<strong>線形結合</strong>、linear combination）といいます。
                係数をすべて <InlineMath math="0" /> にすれば、どんなベクトルの組でも一次結合は零ベクトルになります。
                問題は、それ以外の係数で零ベクトルが作れるかどうかです。
            </p>

            {/* Definition 1.4-1 */}
            <ContentBox type="definition" title="Definition 1.4-1 （一次独立）">
                <p>
                    <InlineMath math="k" /> 個のベクトル <InlineMath math="\mathbf{v}_1, \dots, \mathbf{v}_k" /> について、
                    以下の式（一次関係式）が成立するのが、係数がすべて <InlineMath math="0" /> のとき（<InlineMath math="c_1 = \dots = c_k = 0" />）に限る場合、
                    これらのベクトルは<strong>一次独立</strong>（linearly independent）であるという。
                </p>
                <BlockMath math="c_1 \mathbf{v}_1 + \dots + c_k \mathbf{v}_k = \mathbf{0}" />
                <p>
                    逆に、係数がすべて <InlineMath math="0" /> でなくてもこの式が成り立つ場合（少なくとも一つの <InlineMath math="c_i \neq 0" /> が存在する場合）、
                    これらのベクトルは<strong>一次従属</strong>（linearly dependent）であるという。
                </p>
            </ContentBox>

            {/* Example 1.4-1 */}
            <ContentBox type="example" title="Example 1.4-1">
                <p>
                    <InlineMath math="\mathbb{R}^2" /> において、次のベクトルの組は一次独立か。
                </p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                    <li>
                        <InlineMath math="\mathbf{a} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \mathbf{b} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}" />
                    </li>
                    <li>
                        <InlineMath math="\mathbf{c} = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \mathbf{d} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}" />
                    </li>
                </ol>
                <p className="font-bold mt-4">解．</p>
                <p>
                    (1) <InlineMath math="c_1 \mathbf{a} + c_2 \mathbf{b} = \mathbf{0}" /> とおくと、
                    <InlineMath math="\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}" /> より <InlineMath math="c_1 = 0, c_2 = 0" />。
                    よって<strong>一次独立</strong>。
                </p>
                <p>
                    (2) <InlineMath math="\mathbf{d} = 2\mathbf{c}" /> であるから、<InlineMath math="2\mathbf{c} - \mathbf{d} = \mathbf{0}" />。
                    係数が <InlineMath math="(2, -1)" /> であり、すべて <InlineMath math="0" /> ではない。
                    よって<strong>一次従属</strong>。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                (2) では、<InlineMath math="\mathbf{d}" /> が <InlineMath math="\mathbf{c}" /> の2倍として書けることが、一次従属の原因でした。この見方は一般に通用します。
            </p>

            <ContentBox type="remark" title="一次独立・一次従属の直感的な意味">
                <ul className="list-disc list-inside space-y-2">
                    <li>
                        <strong>一次従属</strong>: あるベクトルが、他のベクトルの一次結合で表せる状態です。
                        <br />
                        例えば <InlineMath math="\mathbf{v}_3 = 2\mathbf{v}_1 - \mathbf{v}_2" /> のように書けるなら、<InlineMath math="\mathbf{v}_3" /> は「新しい方向」を持っておらず、情報として冗長です。
                        このとき <InlineMath math="2\mathbf{v}_1 - \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}" /> となり、係数がすべて0でない一次関係式が成り立ちます。
                    </li>
                    <li>
                        <strong>一次独立</strong>: どのベクトルも、他のベクトルの一次結合では表せない状態です。
                        それぞれのベクトルが「独自の方向」を向いており、無駄がない状態です。
                    </li>
                </ul>
            </ContentBox>

            <Figure label="Figure 1.4-2" caption={<>一次独立と一次従属。2つのベクトルが一次独立ならば、平面を張る。一次従属ならば、同じ直線の上にある。</>}>
                <Fig1_4_2 />
            </Figure>

            <p className="leading-relaxed">図で見たように、平面の2本のベクトルが一次従属になるのは、一方が他方の直線上に乗ってしまうときです。このとき2本を組み合わせても、その直線の外へは出られません。一次独立であれば、平面のどの点にも到達できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">一次独立かどうかの判定は、結局のところ、係数を未知数とする連立1次方程式が零以外の解をもつかを調べる作業になります。第3章で学ぶ解法を使うと、本数や次元が大きくなっても機械的に判定できます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>
                        <strong>コーシー＝シュワルツの不等式</strong>: <InlineMath math="|\mathbf{a} \cdot \mathbf{b}| \leq \|\mathbf{a}\| \|\mathbf{b}\|" /><br />
                        <span className="text-sm text-slate-600 dark:text-slate-400 ml-6">内積の絶対値は、各ノルムの積以下である。</span>
                    </li>
                    <li>
                        <strong>三角不等式</strong>: <InlineMath math="\|\mathbf{a} + \mathbf{b}\| \leq \|\mathbf{a}\| + \|\mathbf{b}\|" /><br />
                        <span className="text-sm text-slate-600 dark:text-slate-400 ml-6">ベクトルの長さに関する基本的な性質。</span>
                    </li>
                    <li>
                        <strong>一次独立</strong>: <InlineMath math="\displaystyle \sum_{i=1}^{k} c_i \mathbf{v}_i = \mathbf{0} \implies c_1 = \cdots = c_k = 0" />。<br />
                        <span className="text-sm text-slate-600 dark:text-slate-400 ml-6">どのベクトルも他のベクトルの組み合わせで表せない状態。</span>
                    </li>
                </ul>
            </ContentBox>
        </section>
    );
}
