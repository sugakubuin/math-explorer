import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function MonomialIdealsAndDickson() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で見たように、多項式の割り算では、先頭項が打ち消される様子が重要でした。先頭項は単項式なので、単項式だけで生成されるイデアルを理解できれば、先頭項の振る舞いを調べる土台になります。単項式だけで生成されるイデアルは、どの多項式が属するかが、項ごとの割り切れ関係だけで決まる、扱いやすいイデアルです。</p>

            <p className="leading-relaxed">この節では、まず単項式イデアルを定義し、所属判定の方法を確かめます。次に、どの単項式イデアルも有限個の単項式で生成されるという、ディクソンの補題を証明します。これは、次章以降のあらゆる有限性の議論の源になります。最後に、ディクソンの補題の応用として、単項式順序の整列性が、「積との両立」と「<InlineMath math="1" /> が最小」だけから従うことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単項式イデアルと所属判定</h2>

            <p className="leading-relaxed">単項式の集合が生成するイデアルを、単項式イデアルといいます。ここでは、生成する集合が無限集合であってもよいことにします。</p>

            <ContentBox type="definition" title="Definition 1.3-1 (単項式イデアル)">
                <p><InlineMath math="A \subset \mathbb{N}^n" /> を（無限でもよい）部分集合とする。単項式の集合 <InlineMath math="\{x^\alpha : \alpha \in A\}" /> が生成するイデアル</p>
                <BlockMath math="\langle x^\alpha : \alpha \in A \rangle" />
                <p>を<b>単項式イデアル（monomial ideal）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 (階段を作る単項式イデアル)">
                <p>2 変数のイデアル <InlineMath math="I = \langle x^3,\ x^2 y,\ x y^3,\ y^4 \rangle" /> を考える。単項式 <InlineMath math="x^a y^b" /> が <InlineMath math="I" /> に属する条件は、<InlineMath math="a \ge 3" />、または <InlineMath math="a \ge 2" /> かつ <InlineMath math="b \ge 1" />、または <InlineMath math="a \ge 1" /> かつ <InlineMath math="b \ge 3" />、または <InlineMath math="b \ge 4" /> である。属さない単項式の指数 <InlineMath math="(a, b)" /> は、<InlineMath math="(0,0), (0,1), (0,2), (0,3), (1,0), (1,1), (1,2), (2,0)" /> の 8 個で、指数の平面で階段の形に並ぶ。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<>単項式イデアル <InlineMath math="\langle x^3, x^2 y, x y^3, y^4 \rangle" /> に属する単項式の指数（濃い点）と、属さない 8 個の指数（白い点）。枠は生成元の 4 個。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">単項式が単項式イデアルに属するかどうかは、生成する単項式のどれかで割り切れるかどうかだけで決まります。</p>

            <ContentBox type="lemma" title="Lemma 1.3-1 (単項式の所属)">
                <p><InlineMath math="I = \langle x^\alpha : \alpha \in A \rangle" /> を単項式イデアルとする。単項式 <InlineMath math="x^\beta" /> が <InlineMath math="I" /> に属することと、ある <InlineMath math="\alpha \in A" /> について <InlineMath math="x^\alpha" /> が <InlineMath math="x^\beta" /> を割り切る（すなわち <InlineMath math="\beta - \alpha \in \mathbb{N}^n" /> となる）ことは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>割り切るなら、<InlineMath math="x^\beta = x^{\beta - \alpha} x^\alpha" /> なので <InlineMath math="x^\beta \in I" /> である。逆に <InlineMath math="x^\beta \in I" /> とすると、有限個の <InlineMath math="\alpha(1), \ldots, \alpha(k) \in A" /> と多項式 <InlineMath math="h_1, \ldots, h_k" /> で</p>
                <BlockMath math="x^\beta = \sum_{i=1}^{k} h_i\, x^{\alpha(i)}" />
                <p>と書ける。右辺を、各 <InlineMath math="h_i" /> を項に展開して書くと、項の単項式はどれも、ある <InlineMath math="x^{\alpha(i)}" /> の倍数である。左辺は単項式 <InlineMath math="x^\beta" /> だけを含むので、右辺で <InlineMath math="x^\beta" /> の係数が 0 でなくなるには、展開した項の少なくとも 1 つが <InlineMath math="x^\beta" /> でなければならない。この項は <InlineMath math="x^{\alpha(i)}" /> の倍数なので、<InlineMath math="x^{\alpha(i)}" /> は <InlineMath math="x^\beta" /> を割り切る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を、項ごとに適用すると、一般の多項式の所属判定が、単項式の割り切れ判定に帰着します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (多項式の所属)">
                <p><InlineMath math="I" /> を単項式イデアルとする。多項式 <InlineMath math="f" /> が <InlineMath math="I" /> に属することと、<InlineMath math="f" /> のすべての項が <InlineMath math="I" /> に属することは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>すべての項が <InlineMath math="I" /> に属するなら、イデアルは和で閉じているので <InlineMath math="f \in I" /> である。逆に <InlineMath math="f \in I" /> として、<InlineMath math="f = \sum h_i x^{\alpha(i)}" /> と書く。右辺を項に展開すると、各項は <InlineMath math="x^{\alpha(i)}" /> の倍数で、したがって <InlineMath math="I" /> に属する。<InlineMath math="f" /> の各項 <InlineMath math="c x^\beta" />（<InlineMath math="c \ne 0" />）の係数 <InlineMath math="c" /> は、展開した項のうち単項式が <InlineMath math="x^\beta" /> であるものの係数の和なので、そのような項が少なくとも 1 つある。この項が <InlineMath math="I" /> に属するので、<InlineMath math="x^\beta" /> は <InlineMath math="I" /> に属し、<InlineMath math="c x^\beta \in I" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Example 1.3-1 のイデアルで、いくつかの多項式の所属を判定してみましょう。</p>

            <ContentBox type="example" title="Example 1.3-2 (単項式イデアルの所属判定)">
                <p><InlineMath math="I = \langle x^3, x^2 y, x y^3, y^4 \rangle" /> とする。<InlineMath math="x^2 y^2" /> は <InlineMath math="x^2 y" /> で割り切れるので、<InlineMath math="I" /> に属する。<InlineMath math="x y^2" /> は、どの生成元でも割り切れないので、<InlineMath math="I" /> に属さない。<InlineMath math="3x^3 + y^4" /> は、2 つの項がそれぞれ <InlineMath math="x^3" />、<InlineMath math="y^4" /> で割り切れるので、Proposition 1.3-1 より <InlineMath math="I" /> に属する。<InlineMath math="x^3 + x y^2" /> は、項 <InlineMath math="x y^2" /> が属さないので、<InlineMath math="I" /> に属さない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディクソンの補題と昇鎖条件</h2>

            <p className="leading-relaxed">単項式イデアルを生成する単項式の集合は、無限でも構いませんでしたが、実際には有限個で十分です。これがディクソンの補題で、証明は、変数の個数についての帰納法で、最後の変数の指数ごとに切り口を調べます。</p>

            <ContentBox type="theorem" title="Theorem 1.3-1 (ディクソンの補題)">
                <p>単項式イデアル <InlineMath math="I = \langle x^\alpha : \alpha \in A \rangle" /> は、有限個の <InlineMath math="\alpha(1), \ldots, \alpha(s) \in A" /> によって</p>
                <BlockMath math="I = \langle x^{\alpha(1)}, \ldots, x^{\alpha(s)} \rangle" />
                <p>と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> に関する帰納法で示す。<InlineMath math="n = 1" /> のとき、<InlineMath math="A \subset \mathbb{N}" /> の最小元 <InlineMath math="\beta" /> を取ると、<InlineMath math="x^\beta" /> が他のすべての <InlineMath math="x^\alpha" /> を割り切るので、<InlineMath math="I = \langle x^\beta \rangle" /> である。</p>
                <p className="mt-2"><InlineMath math="n > 1" /> とし、<InlineMath math="n - 1" /> 変数で成り立つとする。単項式を <InlineMath math="x^{\alpha} = x'^{\alpha'} x_n^{m}" /> と書く（<InlineMath math="x' = (x_1, \ldots, x_{n-1})" />）。<InlineMath math="n - 1" /> 変数の単項式イデアル <InlineMath math="J" /> を、「ある <InlineMath math="m" /> について <InlineMath math="x'^{\alpha'} x_n^m \in I" /> となる <InlineMath math="x'^{\alpha'}" />」の全体が生成するものとする。帰納法の仮定により、<InlineMath math="J = \langle x'^{\beta(1)}, \ldots, x'^{\beta(r)} \rangle" /> と、有限個の生成元で書け、各 <InlineMath math="j" /> について <InlineMath math="x'^{\beta(j)} x_n^{m_j} \in I" /> となる <InlineMath math="m_j" /> がある。<InlineMath math="\displaystyle m = \max_j m_j" /> とおく。</p>
                <p className="mt-2">各 <InlineMath math="k = 0, 1, \ldots, m - 1" /> について、<InlineMath math="x'^{\alpha'} x_n^k \in I" /> となる <InlineMath math="x'^{\alpha'}" /> の全体が生成する単項式イデアルを <InlineMath math="J_k" /> とする。帰納法の仮定により、<InlineMath math="J_k" /> も有限個の単項式 <InlineMath math="x'^{\gamma(k, 1)}, \ldots, x'^{\gamma(k, r_k)}" /> で生成され、<InlineMath math="x'^{\gamma(k, l)} x_n^k \in I" /> である。</p>
                <p className="mt-2">有限集合 <InlineMath math="\{x'^{\beta(j)} x_n^m\}_j \cup \{x'^{\gamma(k, l)} x_n^k\}_{k, l}" /> を <InlineMath math="T" /> とおく。これらはすべて <InlineMath math="I" /> に属する。<InlineMath math="I" /> の任意の単項式 <InlineMath math="x'^{\alpha'} x_n^p" /> を取る。<InlineMath math="p \ge m" /> なら、<InlineMath math="x'^{\alpha'} \in J" /> なので、ある <InlineMath math="x'^{\beta(j)}" /> で割り切れ、<InlineMath math="x'^{\alpha'} x_n^p" /> は <InlineMath math="x'^{\beta(j)} x_n^m" /> で割り切れる。<InlineMath math="p < m" /> なら、<InlineMath math="x'^{\alpha'} \in J_p" /> なので、ある <InlineMath math="x'^{\gamma(p, l)}" /> で割り切れ、<InlineMath math="x'^{\alpha'} x_n^p" /> は <InlineMath math="x'^{\gamma(p, l)} x_n^p" /> で割り切れる。よって、<InlineMath math="I" /> の単項式はすべて <InlineMath math="T" /> のどれかで割り切れる。</p>
                <p className="mt-2">最後に、<InlineMath math="T" /> の各単項式は <InlineMath math="I" /> に属するので、Lemma 1.3-1 により、ある <InlineMath math="x^\alpha" />（<InlineMath math="\alpha \in A" />）で割り切れる。こうして選んだ有限個の <InlineMath math="\alpha \in A" /> が生成するイデアルは、<InlineMath math="T" /> のすべての単項式を含み、したがって <InlineMath math="I" /> のすべての単項式を含む。ゆえに <InlineMath math="I" /> は、<InlineMath math="A" /> の有限部分集合が生成する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ディクソンの補題は、無限個の条件で定まるイデアルが、実は有限個の条件で定まることを保証します。次の例では、積 <InlineMath math="ab" /> が 6 以上という、無限個の単項式で定まるイデアルが、4 個の単項式で生成されることを確かめます。</p>

            <ContentBox type="example" title="Example 1.3-3 (無限個の生成元が 4 個に絞られる)">
                <p><InlineMath math="A = \{(a, b) \in \mathbb{N}^2 : ab \ge 6\}" /> とし、<InlineMath math="I = \langle x^a y^b : (a, b) \in A \rangle" /> とする。<InlineMath math="A" /> は無限集合である。しかし、<InlineMath math="I" /> は、</p>
                <BlockMath math="I = \langle x y^6,\ x^2 y^3,\ x^3 y^2,\ x^6 y \rangle" />
                <p>と書ける。実際、<InlineMath math="a = 1" /> なら <InlineMath math="b \ge 6" /> なので <InlineMath math="x y^6" /> で、<InlineMath math="a = 2" /> なら <InlineMath math="b \ge 3" /> なので <InlineMath math="x^2 y^3" /> で、<InlineMath math="a = 3, 4, 5" /> なら <InlineMath math="b \ge 2" /> なので <InlineMath math="x^3 y^2" /> で、<InlineMath math="a \ge 6" /> なら <InlineMath math="b \ge 1" /> なので <InlineMath math="x^6 y" /> で、それぞれ割り切れる。この 4 個は、どれも <InlineMath math="ab = 6" /> を満たし、互いに割り切らない。</p>
            </ContentBox>

            <p className="leading-relaxed">ディクソンの補題から、単項式イデアルの昇鎖が止まることも従います。後で、これを一般のイデアルに拡張します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-2 (単項式イデアルの昇鎖条件)">
                <p>単項式イデアルの昇鎖 <InlineMath math="I_1 \subset I_2 \subset I_3 \subset \cdots" /> は、ある <InlineMath math="N" /> で止まる。すなわち、<InlineMath math="k \ge N" /> ならば <InlineMath math="I_k = I_N" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>和集合 <InlineMath math="\displaystyle I = \bigcup_k I_k" /> は、昇鎖なのでイデアルである。<InlineMath math="I" /> の元は、ある <InlineMath math="I_k" /> に属し、<InlineMath math="I_k" /> の単項式の一次結合なので、<InlineMath math="I" /> は <InlineMath math="I" /> の単項式で生成される単項式イデアルである。ディクソンの補題により、<InlineMath math="I = \langle x^{\alpha(1)}, \ldots, x^{\alpha(s)} \rangle" /> と、有限個で書ける。各 <InlineMath math="x^{\alpha(i)}" /> は、ある <InlineMath math="I_{k_i}" /> に属する。<InlineMath math="\displaystyle N = \max_i k_i" /> とおくと、すべての <InlineMath math="x^{\alpha(i)}" /> が <InlineMath math="I_N" /> に属するので、<InlineMath math="I \subset I_N" /> である。したがって、<InlineMath math="k \ge N" /> なら <InlineMath math="I_N \subset I_k \subset I \subset I_N" /> で、<InlineMath math="I_k = I_N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単項式順序の整列性</h2>

            <p className="leading-relaxed">Definition 1.1-2 では、単項式順序の条件に「整列性」を入れました。この条件は、実際には、「<InlineMath math="1" /> が最小」というずっと弱い条件に置き換えられます。ディクソンの補題の応用です。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (整列性の言い換え)">
                <p>単項式全体の上の全順序 <InlineMath math=">" /> が、積と両立し、かつ、すべての単項式 <InlineMath math="x^\alpha" /> について <InlineMath math="x^\alpha \ge 1" /> を満たすならば、<InlineMath math=">" /> は整列順序である。したがって、<InlineMath math=">" /> は単項式順序である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>空でない集合 <InlineMath math="S \subset \mathbb{N}^n" /> に最小元がないと仮定する。<InlineMath math="I = \langle x^\alpha : \alpha \in S \rangle" /> に、ディクソンの補題を使うと、有限個の <InlineMath math="\alpha(1), \ldots, \alpha(s) \in S" /> で <InlineMath math="I" /> が生成される。全順序の有限集合には最小元があるので、これらの中で最小のものを <InlineMath math="\alpha(1)" /> とする。任意の <InlineMath math="\alpha \in S" /> について、<InlineMath math="x^\alpha \in I" /> なので、Lemma 1.3-1 により、ある <InlineMath math="i" /> と <InlineMath math="\gamma \in \mathbb{N}^n" /> で <InlineMath math="x^\alpha = x^{\alpha(i)} x^\gamma" /> と書ける。<InlineMath math="x^\gamma \ge 1" /> を、積との両立によって <InlineMath math="x^{\alpha(i)}" /> 倍すると、<InlineMath math="x^\alpha \ge x^{\alpha(i)} \ge x^{\alpha(1)}" /> である。よって <InlineMath math="x^{\alpha(1)}" /> が <InlineMath math="S" /> の最小元になり、仮定に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この言い換えにより、新しい単項式順序を作るときは、全順序であること、積と両立すること、そして <InlineMath math="1" /> が最小であることだけを確かめれば十分になります。</p>

            <ContentBox type="remark" title="Remark (整列性と「1 が最小」の関係)">
                <p>逆に、整列順序で積と両立するなら、<InlineMath math="1" /> が最小であることも従います。もし <InlineMath math="x^\alpha < 1" /> となる単項式があれば、積との両立を繰り返し使って、<InlineMath math="1 > x^\alpha > x^{2\alpha} > \cdots" /> という無限に減少する列が得られ、整列性に反するからです。したがって、単項式順序の 3 条件のうち、整列性は「<InlineMath math="1" /> が最小」と言い換えられます。たとえば一変数では、<InlineMath math="1 < x" /> が決まれば、積との両立から <InlineMath math="x^a < x^{a+1}" /> がすべて決まるので、単項式順序は次数による順序ただ 1 つになります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、ディクソンの補題を使って、一般のイデアルの先頭項を調べ、ヒルベルトの基底定理を証明し直します。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単項式イデアルでは、単項式が属することは、生成元のどれかで割り切れることと同値で、多項式が属することは、すべての項が属することと同値である。</li>
                    <li>ディクソンの補題：単項式イデアルは、有限個の単項式で生成される。</li>
                    <li>単項式イデアルの昇鎖は止まる。</li>
                    <li>単項式順序の整列性は、積との両立と「<InlineMath math="1" /> が最小」から従う。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
