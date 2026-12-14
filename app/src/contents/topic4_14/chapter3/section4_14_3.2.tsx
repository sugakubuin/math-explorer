import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_14_3_2() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">鏡映はクリフォード代数の中で、どのように表されるでしょうか。<InlineMath math="q(v) \neq 0" /> ならば <InlineMath math="v^2 = q(v)" /> がスカラーなので、<InlineMath math="v" /> は可逆で <InlineMath math="v^{-1} = v / q(v)" /> です。そこで、ベクトル <InlineMath math="x" /> を <InlineMath math="v" /> で挟んでみます。関係式 <InlineMath math="v x = 2B(v,x) - x v" /> を使うと</p>

            <BlockMath math="- v x v^{-1} = x - \frac{2 B(x, v)}{q(v)} v" />

            <p className="leading-relaxed">となります。右辺は鏡映 <InlineMath math="r_v(x)" /> そのものです。先頭の符号は、次数対合 <InlineMath math="\alpha" /> を使うと自然に扱えます。<InlineMath math="\alpha(v) = -v" /> なので、<InlineMath math="r_v(x) = \alpha(v) x v^{-1}" /> と書けるからです。</p>

            <p className="leading-relaxed">この観察を一般化し、同じ形の操作で <InlineMath math="V" /> を保つ可逆元をすべて集めます。</p>

            <p className="leading-relaxed">この節では、次の順で進みます。まず、可逆元のうち <InlineMath math="V" /> を保つものが群になることを確かめます。次に、その作用が直交変換になること、核がスカラーだけであることを示します。最後に、スカラーの自由度をノルムで抑えて、ピン群を定義します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クリフォード群</h2>

            <ContentBox type="definition" title="Definition 3.2-1 (クリフォード群)">
                <p>クリフォード代数の可逆元全体を <InlineMath math="\mathrm{Cl}^{\times}" /> と書く。</p>
                <BlockMath math="\Gamma(V, q) = \{ x \in \mathrm{Cl}^{\times} \mid \alpha(x) V x^{-1} \subset V \}" />
                <p className="mt-2">を<b>クリフォード群</b>（Clifford group）またはリプシッツ群（Lipschitz group）という。<InlineMath math="x \in \Gamma" /> に対し、<InlineMath math="\rho_x(v) = \alpha(x) v x^{-1}" /> で定まる <InlineMath math="\rho_x : V \to V" /> を、ねじれた随伴作用（twisted adjoint action）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (ベクトルはクリフォード群の元)">
                <p><InlineMath math="q(v) \neq 0" /> である <InlineMath math="v \in V" /> は <InlineMath math="\Gamma(V, q)" /> に属し、<InlineMath math="\rho_v = r_v" /> である。また <InlineMath math="K^{\times}" /> の元 <InlineMath math="c" /> も <InlineMath math="\Gamma" /> に属し、<InlineMath math="\rho_c = \mathrm{id}" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Gamma" /> が群になることと、作用の核を決定することが次の目標です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (クリフォード群の作用)">
                <p><InlineMath math="\Gamma(V, q)" /> は群であり、<InlineMath math="x \mapsto \rho_x" /> は群準同型 <InlineMath math="\rho : \Gamma \to O(V, q)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho_x" /> は単射な線形写像なので、有限次元の <InlineMath math="V" /> の同型である。<InlineMath math="\alpha" /> は代数準同型だから <InlineMath math="\rho_{xy} = \rho_x \rho_y" /> となる。全射性から <InlineMath math="\rho_x^{-1} = \rho_{x^{-1}}" /> となり、<InlineMath math="x^{-1} \in \Gamma" /> である。</p>
                <p className="mt-2">次に <InlineMath math="w = \rho_x(v)" /> とする。<InlineMath math="w \in V" /> だから <InlineMath math="w = -\alpha(w) = x v \, \alpha(x)^{-1}" /> でもある。二つの表し方を掛けると</p>
                <BlockMath math="w^2 = \alpha(x) v^2 \alpha(x)^{-1} = q(v)" />
                <p className="mt-2">となる。よって <InlineMath math="q(\rho_x v) = q(v)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで <InlineMath math="\rho" /> が直交群への準同型であることが分かりました。次は核を調べます。核が小さければ、<InlineMath math="\Gamma" /> は直交群の情報をほぼそのまま持っていることになります。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (作用の核)">
                <p><InlineMath math="\ker \rho = K^{\times}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\rho_x = \mathrm{id}" /> は、すべての <InlineMath math="v \in V" /> で <InlineMath math="\alpha(x) v = v x" /> を意味する。<InlineMath math="x = x_0 + x_1" /> と偶部分と奇部分に分けると、<InlineMath math="x_0 v = v x_0" /> と <InlineMath math="-x_1 v = v x_1" /> になる。</p>
                <p className="mt-2">直交基底 <InlineMath math="e_i" /> を使う。<InlineMath math="x_0 = a + e_1 b" /> と書く。ここで <InlineMath math="a, b" /> は <InlineMath math="e_1" /> を含まない積の線形結合で、<InlineMath math="a" /> は偶元、<InlineMath math="b" /> は奇元である。<InlineMath math="e_1 x_0 = x_0 e_1" /> を計算すると <InlineMath math="2 q(e_1) b = 0" /> となるので <InlineMath math="b = 0" /> である。</p>
                <p className="mt-2">同様に <InlineMath math="x_1 = a' + e_1 b'" /> で <InlineMath math="-x_1 e_1 = e_1 x_1" /> を計算すると <InlineMath math="b' = 0" /> である。これをすべての <InlineMath math="e_i" /> に適用すると、<InlineMath math="x_0" /> と <InlineMath math="x_1" /> はどの <InlineMath math="e_i" /> も含まないのでスカラーである。<InlineMath math="x_1" /> は奇元だから <InlineMath math="0" /> となり、<InlineMath math="x = x_0 \in K" /> である。<InlineMath math="x" /> は可逆なので <InlineMath math="x \in K^{\times}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">二つの結果を、鏡映の定理と合わせると、クリフォード群の構造が完全に分かります。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (クリフォード群の構造)">
                <p><InlineMath math="\rho : \Gamma(V, q) \to O(V, q)" /> は全射で、核は <InlineMath math="K^{\times}" /> である。したがって、<InlineMath math="\Gamma(V, q)" /> の任意の元は、<InlineMath math="c \in K^{\times}" /> と <InlineMath math="q(v_i) \neq 0" /> である <InlineMath math="v_i \in V" /> を使って</p>
                <BlockMath math="x = c \, v_1 v_2 \cdots v_k" />
                <p className="mt-2">と表される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直交変換は鏡映の積であり、<InlineMath math="\rho_{v_1 \cdots v_k} = r_{v_1} \cdots r_{v_k}" /> だから <InlineMath math="\rho" /> は全射である。<InlineMath math="x \in \Gamma" /> に対し、<InlineMath math="\rho_x = \rho_y" /> となる <InlineMath math="y = v_1 \cdots v_k" /> をとると、<InlineMath math="x y^{-1} \in \ker \rho = K^{\times}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムとピン群</h2>

            <p className="leading-relaxed">全射 <InlineMath math="\rho" /> の核 <InlineMath math="K^{\times}" /> は大きすぎます。被覆の次数を小さくするために、クリフォード群の元の「長さ」を定め、長さが <InlineMath math="1" /> の元に制限します。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (ノルム)">
                <p><InlineMath math="x \in \Gamma(V, q)" /> に対し、<InlineMath math="N(x) = x^{t} x" /> は <InlineMath math="K^{\times}" /> の元であり、</p>
                <BlockMath math="N(xy) = N(x) N(y)" />
                <p className="mt-2">が成り立つ。これを <InlineMath math="x" /> の<b>ノルム</b>（norm）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = c \, v_1 \cdots v_k" /> と書くと、転置は順序を逆にするから</p>
                <BlockMath math="N(x) = c^2 q(v_1) q(v_2) \cdots q(v_k)" />
                <p className="mt-2">である。<InlineMath math="N(x)" /> はスカラーなので、<InlineMath math="N(xy) = y^{t} x^{t} x y = y^{t} N(x) y = N(x) N(y)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここからは、<InlineMath math="K = \mathbb{R}" /> とします。実数体では、値が <InlineMath math="0" /> でないベクトルは定数倍して <InlineMath math="q(v) = \pm 1" /> にできます。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (ピン群)">
                <p>実二次空間 <InlineMath math="(V, q)" /> に対し、</p>
                <BlockMath math="\mathrm{Pin}(V, q) = \{ x \in \Gamma(V, q) \mid N(x) = \pm 1 \}" />
                <p className="mt-2">を<b>ピン群</b>（pin group）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (ピン群の元)">
                <p><InlineMath math="q(v) = \pm 1" /> である <InlineMath math="v" /> は <InlineMath math="\mathrm{Pin}(V, q)" /> に属する。正定値で <InlineMath math="\dim V = 1" />、<InlineMath math="V = \mathbb{R} e" />、<InlineMath math="q(e) = 1" /> の場合、<InlineMath math="\mathrm{Pin} = \{ \pm 1, \pm e \}" /> は位数 <InlineMath math="4" /> の群である。</p>
            </ContentBox>

            <p className="leading-relaxed">ピン群に制限しても、直交群への全射性は失われません。失われるのは、核の余分な自由度だけです。<InlineMath math="\mathbb{R}^{\times}" /> という大きな核が、ノルムの条件によって2つの元にまで小さくなります。次の命題でこれを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-3 (ピン群から直交群への全射)">
                <p><InlineMath math="\rho" /> は全射 <InlineMath math="\mathrm{Pin}(V, q) \to O(V, q)" /> を与え、その核は <InlineMath math="\{ \pm 1 \}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直交変換は鏡映の積で、<InlineMath math="r_v = r_{cv}" /> だから、<InlineMath math="q(v) = \pm 1" /> にとれる。それらの積は <InlineMath math="\mathrm{Pin}" /> に属する。核は <InlineMath math="K^{\times} \cap \mathrm{Pin}" /> であり、<InlineMath math="N(c) = c^2 = \pm 1" /> より <InlineMath math="c = \pm 1" /> である。<InlineMath math="-1" /> は、<InlineMath math="q(e) = \pm 1" /> の <InlineMath math="e" /> を使って <InlineMath math="e e" /> か <InlineMath math="e (-e)" /> と表されるので、<InlineMath math="\mathrm{Pin}" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">名前の由来は少し遊び心のあるものです。直交群 <InlineMath math="O(n)" /> を覆う群がピン群で、回転群 <InlineMath math="SO(n)" /> を覆う群がスピン群です。スピンから頭文字の <InlineMath math="S" /> を取ると、ピンになるというわけです。</p>

            <ContentBox type="remark" title="複素数体の場合">
                <p>複素数体では、<InlineMath math="q(v) = 1" /> となるようにすべての非等方ベクトルを正規化できます。そのため、複素のスピン群はふつう <InlineMath math="N(x) = 1" /> の元で定義します。本章の以下の議論は実数体を主に扱い、スピノールの構成では複素化を使います。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、偶元に制限して、回転群の被覆を作ります。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\Gamma = \{ x \mid \alpha(x) V x^{-1} \subset V \}" /> は <InlineMath math="O(V, q)" /> に全射し、核は <InlineMath math="K^{\times}" /> である。</li>
                    <li><InlineMath math="\Gamma" /> の元は、スカラーとベクトルの積で表される。</li>
                    <li>ノルム <InlineMath math="N(x) = x^{t} x" /> はスカラーで、乗法的である。</li>
                    <li><InlineMath math="\mathrm{Pin} \to O(V, q)" /> は全射で、核は <InlineMath math="\{ \pm 1 \}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
