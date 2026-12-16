import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Height() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">線形代数では、方程式を 1 本課すと、解の空間の次元は高々 <InlineMath math="1" /> しか下がりませんでした。同じことが一般のネーター環でも成り立ちます。これがクルルの単項イデアル定理です。</p>

            <p className="leading-relaxed">この定理から、ネーター局所環の次元が有限であることがわかります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高さと余高さ</h2>

            <ContentBox type="definition" title="Definition 8.2-1 (高さと余高さ)">
                <p>素イデアル <InlineMath math="\mathfrak{p}" /> に対して、<InlineMath math="\mathrm{ht} \, \mathfrak{p} = \dim A_{\mathfrak{p}}" /> を<b>高さ</b>、<InlineMath math="\mathrm{coht} \, \mathfrak{p} = \dim A/\mathfrak{p}" /> を<b>余高さ</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-1 (高さの例)">
                <p><InlineMath math="k[x, y]" /> では、<InlineMath math="(0)" /> の高さは <InlineMath math="0" />、<InlineMath math="(x)" /> の高さは <InlineMath math="1" />、<InlineMath math="(x, y)" /> の高さは <InlineMath math="2" /> である。<InlineMath math="(x)" /> の余高さは <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">素イデアルの位置を、下と上の 2 方向の鎖の長さで表します。定義から、<InlineMath math="\mathrm{ht} \, \mathfrak{p} + \mathrm{coht} \, \mathfrak{p} \leq \dim A" /> が成り立ちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クルルの定理</h2>

            <p className="leading-relaxed">以下、<InlineMath math="A" /> はネーター環とします。定理の証明では、記号冪と中山の補題、アルティン環の性質を組み合わせます。これまでの章の道具が総動員されます。</p>

            <ContentBox type="theorem" title="Theorem 8.2-1 (単項イデアル定理)">
                <p><InlineMath math="x \in A" />、<InlineMath math="\mathfrak{p}" /> を <InlineMath math="(x)" /> を含む極小な素イデアルとすると、次が成り立つ。</p>
                <BlockMath math="\mathrm{ht} \, \mathfrak{p} \leq 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A_{\mathfrak{p}}" /> に移り、<InlineMath math="A" /> は極大イデアル <InlineMath math="\mathfrak{p}" /> をもつ局所環とする。<InlineMath math="\mathfrak{q} \subsetneq \mathfrak{p}" /> を素イデアルとし、<InlineMath math="\mathrm{ht} \, \mathfrak{q} = 0" /> を示す。<InlineMath math="A/(x)" /> は素イデアルが <InlineMath math="\mathfrak{p}/(x)" /> だけのネーター環なのでアルティン環である（Theorem 1.4-2）。よって <InlineMath math="(x) + \mathfrak{q}^{(n)}" /> は、ある <InlineMath math="n" /> で止まる。<InlineMath math="f \in \mathfrak{q}^{(n)}" /> を <InlineMath math="f = a x + g" />（<InlineMath math="g \in \mathfrak{q}^{(n+1)}" />）と書くと <InlineMath math="a x \in \mathfrak{q}^{(n)}" /> である。<InlineMath math="x \notin \mathfrak{q}" /> なので <InlineMath math="a \in \mathfrak{q}^{(n)}" /> となり、<InlineMath math="\mathfrak{q}^{(n)} = x \mathfrak{q}^{(n)} + \mathfrak{q}^{(n+1)}" /> である。中山の補題により <InlineMath math="\mathfrak{q}^{(n)} = \mathfrak{q}^{(n+1)}" /> である。<InlineMath math="A_{\mathfrak{q}}" /> では <InlineMath math="\mathfrak{q}^n A_{\mathfrak{q}} = \mathfrak{q}^{n+1} A_{\mathfrak{q}}" /> で、再び中山の補題により <InlineMath math="\mathfrak{q}^n A_{\mathfrak{q}} = 0" /> である。よって <InlineMath math="\dim A_{\mathfrak{q}} = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を帰納的に使うと、生成元が複数の場合に広がります。<InlineMath math="r" /> 本の方程式で定まる図形の成分は、次元が高々 <InlineMath math="r" /> しか下がりません。</p>

            <ContentBox type="theorem" title="Theorem 8.2-2 (高さ定理)">
                <p><InlineMath math="\mathfrak{p}" /> が <InlineMath math="(x_1, \ldots, x_r)" /> を含む極小な素イデアルならば、<InlineMath math="\mathrm{ht} \, \mathfrak{p} \leq r" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="r" /> に関する帰納法を使う。局所化して <InlineMath math="A" /> は局所環、<InlineMath math="\mathfrak{p}" /> は極大イデアルとする。<InlineMath math="\mathfrak{q} \subsetneq \mathfrak{p}" /> で、間に素イデアルがないものをとり、<InlineMath math="\mathrm{ht} \, \mathfrak{q} \leq r - 1" /> を示せばよい。ある <InlineMath math="x_i" />、たとえば <InlineMath math="x_1" /> は <InlineMath math="\mathfrak{q}" /> に入らない。<InlineMath math="\mathfrak{q} + (x_1)" /> を含む素イデアルは <InlineMath math="\mathfrak{p}" /> だけなので、<InlineMath math="i \geq 2" /> で <InlineMath math="x_i^n = y_i + a_i x_1" />（<InlineMath math="y_i \in \mathfrak{q}" />）となる。<InlineMath math="\mathfrak{p}" /> は <InlineMath math="(x_1, y_2, \ldots, y_r)" /> 上の極小素イデアルで、<InlineMath math="A/(y_2, \ldots, y_r)" /> では単項イデアル上の極小素イデアルになる。よって <InlineMath math="\mathfrak{q}" /> は <InlineMath math="(y_2, \ldots, y_r)" /> 上極小で、帰納法により <InlineMath math="\mathrm{ht} \, \mathfrak{q} \leq r - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ネーター環の素イデアルは有限個の元で生成されるので、この定理から高さは有限です。局所環の次元の有限性がわかります。</p>

            <ContentBox type="corollary" title="Corollary 8.2-1 (有限性)">
                <p>ネーター環の素イデアルの高さは有限である。特に、ネーター局所環の次元は有限で、次が成り立つ。</p>
                <BlockMath math="\dim A \leq \dim_{k} \mathfrak{m}/\mathfrak{m}^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素イデアルは有限生成なので、定理が使える。局所環では、<InlineMath math="\mathfrak{m}" /> は <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2" /> 個の元で生成される（Theorem 4.3-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">パラメータ系</h2>

            <p className="leading-relaxed">逆向きの構成もできます。高さ <InlineMath math="r" /> の素イデアルは、うまく選んだ <InlineMath math="r" /> 個の元の極小素イデアルになります。</p>

            <ContentBox type="theorem" title="Theorem 8.2-3 (高さの実現)">
                <p><InlineMath math="\mathrm{ht} \, \mathfrak{p} = r" /> ならば、<InlineMath math="x_1, \ldots, x_r \in \mathfrak{p}" /> で、<InlineMath math="\mathfrak{p}" /> が <InlineMath math="(x_1, \ldots, x_r)" /> 上の極小素イデアルになるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x_1, \ldots, x_i)" /> を含む素イデアルの高さがすべて <InlineMath math="i" /> 以上となるように選ぶ。<InlineMath math="i < r" /> なら、<InlineMath math="(x_1, \ldots, x_i)" /> 上の高さ <InlineMath math="i" /> の極小素イデアルは有限個で、<InlineMath math="\mathfrak{p}" /> を含まない。Lemma 3.1-2 により、<InlineMath math="x_{i+1} \in \mathfrak{p}" /> をそのどれにも入らないようにとる。<InlineMath math="i = r" /> まで進むと、<InlineMath math="\mathfrak{p}" /> の中の極小素イデアルは高さ <InlineMath math="r" /> なので <InlineMath math="\mathfrak{p}" /> に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">局所環では、これが次元の別の見方を与えます。極大イデアルを「ほぼ」生成する元の最小個数が、次元と一致するのです。</p>

            <ContentBox type="definition" title="Definition 8.2-2 (パラメータ系)">
                <p><InlineMath math="d" /> 次元ネーター局所環 <InlineMath math="(A, \mathfrak{m})" /> の元 <InlineMath math="x_1, \ldots, x_d" /> で、<InlineMath math="\sqrt{(x_1, \ldots, x_d)} = \mathfrak{m}" /> となるものを<b>パラメータ系</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.2-2 (パラメータ系の例)">
                <p>(1) <InlineMath math="k[x, y]_{(x, y)}" /> では <InlineMath math="x, y" /> がパラメータ系である。<InlineMath math="x^2, y^3" /> もそうである。</p>
                <p className="mt-2">(2) <InlineMath math="(k[x, y]/(y^2 - x^3))_{(x, y)}" /> は <InlineMath math="1" /> 次元で、<InlineMath math="x" /> がパラメータ系である。</p>
            </ContentBox>

            <p className="leading-relaxed">定理により、どのネーター局所環にもパラメータ系があります。次は、1 つの元で割ったときの次元の変化を調べます。</p>

            <ContentBox type="corollary" title="Corollary 8.2-2 (超曲面の次元)">
                <p><InlineMath math="(A, \mathfrak{m})" /> をネーター局所環、<InlineMath math="x \in \mathfrak{m}" /> とすると <InlineMath math="\dim A/(x) \geq \dim A - 1" /> である。<InlineMath math="x" /> がどの極小素イデアルにも入らないなら、等号が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A/(x)" /> のパラメータ系 <InlineMath math="x_2, \ldots, x_s" /> の持ち上げと <InlineMath math="x" /> は <InlineMath math="\mathfrak{m}" /> を根基とするので、高さ定理により <InlineMath math="\dim A \leq s" /> である。後半は、<InlineMath math="A/(x)" /> の鎖の最小の素イデアルは <InlineMath math="x" /> を含み極小でないので、鎖を下に 1 つ延長できることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単項イデアル定理は、幾何学の次元の理論の中心です。その意味を補足します。</p>

            <ContentBox type="remark" title="超曲面と次元">
                <p>アフィン空間の超曲面の次元は、空間の次元より <InlineMath math="1" /> 小さくなります。一般に、<InlineMath math="r" /> 本の方程式は次元を高々 <InlineMath math="r" /> 下げます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、高さと方程式の個数の関係を示しました。次の節では、次元を数の増え方から計算する方法を扱います。</p>

            <ContentBox type="note" title="§8.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クルルの高さ定理：<InlineMath math="r" /> 個の元が定めるイデアル上の極小素イデアルの高さは高々 <InlineMath math="r" /> である。</li>
                    <li>ネーター局所環の次元は有限で、<InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2" /> 以下である。</li>
                    <li>ネーター局所環には <InlineMath math="\dim A" /> 個の元からなるパラメータ系がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
