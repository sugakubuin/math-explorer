import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CohenMacaulay() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">次元は、素イデアルの鎖の長さでした。これとは別に、「零因子でない元で次々に割っていける回数」という量があります。これが深さです。</p>

            <p className="leading-relaxed">一般には深さは次元以下です。この 2 つが一致する環は、多くのよい性質をもちます。以下、<InlineMath math="(A, \mathfrak{m})" /> はネーター局所環、<InlineMath math="M" /> は <InlineMath math="0" /> でない有限生成 <InlineMath math="A" /> 加群です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正則列と深さ</h2>

            <ContentBox type="definition" title="Definition 8.5-1 (正則列と深さ)">
                <p><InlineMath math="x_1, \ldots, x_r \in \mathfrak{m}" /> が、各 <InlineMath math="i" /> で <InlineMath math="x_i" /> が <InlineMath math="M/(x_1, \ldots, x_{i-1})M" /> の零因子でないとき、<b><InlineMath math="M" /> 正則列</b>という。延長できない正則列を極大という。正則列の長さの最大値を<b>深さ</b> <InlineMath math="\mathrm{depth} \, M" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (正則列の例)">
                <p>(1) <InlineMath math="k[[x, y]]" /> の <InlineMath math="x, y" /> は正則列で、深さは <InlineMath math="2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="k[[x, y]]/(x^2, x y)" /> では、<InlineMath math="\mathfrak{m}" /> の元はすべて <InlineMath math="x" /> を消すので、深さは <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">深さが <InlineMath math="0" /> であることは、随伴素イデアルで判定できます。<InlineMath math="\mathfrak{m}" /> に正則な元がないことと <InlineMath math="\mathfrak{m} \in \mathrm{Ass}(M)" /> は同値です（Theorem 3.3-3 と素イデアル回避）。</p>

            <p className="leading-relaxed">次に、正則列の長さが選び方によらないことを示すための補題を用意します。</p>

            <ContentBox type="lemma" title="Lemma 8.5-1 (正則な元の交換)">
                <p><InlineMath math="x" />、<InlineMath math="y \in \mathfrak{m}" /> が <InlineMath math="M" /> の零因子でないとする。<InlineMath math="\mathfrak{m} \in \mathrm{Ass}(M/xM)" /> ならば、<InlineMath math="\mathfrak{m} \in \mathrm{Ass}(M/yM)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{m} = \mathrm{Ann}(\bar{z})" /> とする。<InlineMath math="y z = x w" /> と書ける。<InlineMath math="w \in yM" /> なら <InlineMath math="z \in xM" /> となるので <InlineMath math="w \notin yM" /> である。<InlineMath math="a \in \mathfrak{m}" /> について <InlineMath math="a z = x v" /> とすると、<InlineMath math="x (a w - y v) = 0" /> より <InlineMath math="a w \in yM" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、極大な正則列はすべて同じ長さをもつことがわかります。これで深さの定義が意味をもちます。</p>

            <ContentBox type="theorem" title="Theorem 8.5-1 (極大正則列の長さ)">
                <p><InlineMath math="M" /> の極大な正則列はすべて同じ長さをもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>極大列のうち最短のものを <InlineMath math="x_1, \ldots, x_n" /> とし、<InlineMath math="n" /> の帰納法を使う。<InlineMath math="n = 0" /> は明らかで、<InlineMath math="n = 1" /> は Lemma 8.5-1 による。</p>
                <p className="mt-2"><InlineMath math="n \geq 2" /> とし、長さ <InlineMath math="n" /> の任意の正則列 <InlineMath math="y_1, \ldots, y_n" /> が極大であることを示す。素イデアル回避で、すべての <InlineMath math="M/(x_1, \ldots, x_i)M" />、<InlineMath math="M/(y_1, \ldots, y_i)M" />（<InlineMath math="i < n" />）の零因子でない <InlineMath math="z" /> を選ぶ。<InlineMath math="x_1, \ldots, x_{n-1}, z" /> は <InlineMath math="n = 1" /> の場合により極大である。<InlineMath math="x_i" /> と <InlineMath math="z" /> がともに正則で <InlineMath math="z" /> が <InlineMath math="N/x_i N" /> でも正則なら順序を入れ替えられるので、<InlineMath math="z, x_1, \ldots, x_{n-1}" /> も正則列である。同様に <InlineMath math="z, y_1, \ldots, y_{n-1}" /> も正則列である。<InlineMath math="M/zM" /> で帰納法を使うと後者は極大で、<InlineMath math="y_n" /> を含めた正則列がそれ以上延びないことが、<InlineMath math="n = 1" /> の場合から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正則な元で割ると、深さは正確に <InlineMath math="1" /> 下がります。次元と同じように、帰納法で扱えます。</p>

            <ContentBox type="corollary" title="Corollary 8.5-1 (正則な元による剰余)">
                <p><InlineMath math="x \in \mathfrak{m}" /> が <InlineMath math="M" /> の零因子でなければ、次が成り立つ。</p>
                <BlockMath math="\mathrm{depth} \, M/xM = \mathrm{depth} \, M - 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> を含む極大な正則列の長さは、Theorem 8.5-1 により <InlineMath math="\mathrm{depth} \, M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">深さと次元</h2>

            <p className="leading-relaxed">深さは次元を超えません。さらに強く、随伴素イデアルごとに上から抑えられます。</p>

            <ContentBox type="theorem" title="Theorem 8.5-2 (深さの上界)">
                <p><InlineMath math="\mathfrak{p} \in \mathrm{Ass}(M)" /> ならば、次が成り立つ。</p>
                <BlockMath math="\mathrm{depth} \, M \leq \dim A/\mathfrak{p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{depth} \, M" /> の帰納法を使う。<InlineMath math="0" /> なら明らかである。<InlineMath math="x" /> を正則な元とする。<InlineMath math="N = \{ m \mid \mathfrak{p} m = 0 \} \neq 0" /> で、<InlineMath math="N \subset xM" /> なら正則性から <InlineMath math="N = xN" /> となり、中山の補題に反する。よって <InlineMath math="N" /> の元の像が <InlineMath math="M/xM" /> で <InlineMath math="0" /> でなく、<InlineMath math="\mathfrak{p} + (x)" /> で消える。従って <InlineMath math="\mathfrak{q} \in \mathrm{Ass}(M/xM)" /> で <InlineMath math="\mathfrak{q} \supset \mathfrak{p} + (x)" /> がある。<InlineMath math="x \notin \mathfrak{p}" /> なので <InlineMath math="\dim A/\mathfrak{q} \leq \dim A/\mathfrak{p} - 1" /> で、帰納法を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">特に <InlineMath math="\mathrm{depth} \, A \leq \dim A" /> です。等号が成り立つ場合に名前を付けます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーエン＝マコーレー環</h2>

            <ContentBox type="definition" title="Definition 8.5-2 (コーエン＝マコーレー環)">
                <p>ネーター局所環 <InlineMath math="A" /> が <InlineMath math="\mathrm{depth} \, A = \dim A" /> を満たすとき、<b>コーエン＝マコーレー環</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-2 (CM 環とそうでない環)">
                <p>(1) <InlineMath math="0" /> 次元の局所環と正則局所環は CM である。正則パラメータ系が正則列だからである。</p>
                <p className="mt-2">(2) 正則局所環を <InlineMath math="0" /> でない非単元 <InlineMath math="f" /> で割った環は、深さと次元がともに <InlineMath math="1" /> 下がるので CM である。</p>
                <p className="mt-2">(3) <InlineMath math="k[[x, y]]/(x^2, x y)" /> は次元が <InlineMath math="1" /> で深さが <InlineMath math="0" /> なので CM でない。</p>
            </ContentBox>

            <p className="leading-relaxed">CM 環には、次元の違う成分が埋もれていることがありません。埋め込まれた成分がない、という準素分解の性質として表れます。</p>

            <ContentBox type="theorem" title="Theorem 8.5-3 (CM環の性質)">
                <p><InlineMath math="A" /> を CM 環とする。</p>
                <p className="mt-2">(1) すべての <InlineMath math="\mathfrak{p} \in \mathrm{Ass}(A)" /> で <InlineMath math="\dim A/\mathfrak{p} = \dim A" /> である。特に非孤立な随伴素はない。</p>
                <p className="mt-2">(2) <InlineMath math="x \in \mathfrak{m}" /> が零因子でなければ、<InlineMath math="A/(x)" /> も CM 環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\dim A = \mathrm{depth} \, A \leq \dim A/\mathfrak{p} \leq \dim A" /> である。</p>
                <p className="mt-2">(2) 深さは Corollary 8.5-1 により <InlineMath math="1" /> 下がる。零因子でない元は極小素イデアルに入らないので、次元も Corollary 8.2-2 により <InlineMath math="1" /> 下がる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">正則局所環は CM 環ですが、逆は成り立ちません。CM 性は、多くの特異点がもつ性質です。</p>

            <ContentBox type="example" title="Example 8.5-3 (2 次の錐)">
                <p><InlineMath math="k[[x, y, z]]/(x y - z^2)" /> は超曲面なので CM で、次元は <InlineMath math="2" /> である。<InlineMath math="x, y" /> が正則列になる。原点は正則でないが、CM である。</p>
            </ContentBox>

            <p className="leading-relaxed">幾何学では、CM 性は交点の数を素直に数えるための条件です。この意味を補足します。</p>

            <ContentBox type="remark" title="CM 性の意味">
                <p>CM 環では、パラメータ系がいつも正則列になり、超曲面の交わりの成分は同じ次元をもちます。交点の重複度を素直に数えられるのは、この性質のおかげです。</p>
            </ContentBox>

            <p className="leading-relaxed">この科目では、ネーター性から始めて、整従属、準素分解、局所化、付値、テンソル積、完備化、次元の理論までを学びました。これらは、代数幾何学と整数論の共通の言葉になります。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>極大な正則列の長さは一定で、これを深さという。</li>
                    <li><InlineMath math="\mathrm{depth} \, M \leq \dim A/\mathfrak{p}" />（<InlineMath math="\mathfrak{p} \in \mathrm{Ass}(M)" />）が成り立つ。</li>
                    <li><InlineMath math="\mathrm{depth} \, A = \dim A" /> となる局所環がコーエン＝マコーレー環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
