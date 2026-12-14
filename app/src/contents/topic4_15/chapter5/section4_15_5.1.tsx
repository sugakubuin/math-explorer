import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_5_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">表現は、群を調べるための道具でもあります。指標という数値を使うと、群の中だけの議論では届きにくい定理が証明できます。その代表が、バーンサイドの定理です。位数の素因数が2種類以下の群は、必ず可解になります。この定理には、表現を使わない証明も後から見つかりましたが、指標による証明は、今も最も短くて見通しのよいものです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標値の評価</h2>

            <p className="leading-relaxed">鍵となるのは、指標の値が代数的整数であることと、その値が 1 の冪根の和であることの組み合わせです。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (互いに素な次数と類の大きさ)">
                <p><InlineMath math="\chi" /> を次数 <InlineMath math="d" /> の既約指標、<InlineMath math="C" /> を <InlineMath math="g" /> の共役類とし、<InlineMath math="d" /> と <InlineMath math="|C|" /> が互いに素であるとする。このとき <InlineMath math="\chi(g) = 0" /> であるか、<InlineMath math="g" /> は対応する表現にスカラー倍で作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a d + b |C| = 1" /> となる整数 <InlineMath math="a, b" /> をとると</p>
                <BlockMath math="\frac{\chi(g)}{d} = a \, \chi(g) + b \, \frac{|C| \, \chi(g)}{d}" />
                <p className="mt-2">だから、Lemma 2.4-1 により <InlineMath math="\alpha = \chi(g)/d" /> は代数的整数である。<InlineMath math="\alpha" /> は <InlineMath math="d" /> 個の 1 の冪根の平均だから <InlineMath math="|\alpha| \leq 1" /> で、<InlineMath math="|\alpha| = 1" /> ならばすべての固有値が等しく、<InlineMath math="g" /> はスカラーで作用する。</p>
                <p className="mt-2"><InlineMath math="|\alpha| < 1" /> とする。冪根は <InlineMath math="\mathbb{Q}(\zeta_m)" /> に含まれ、ガロア群の各元 <InlineMath math="\sigma" /> は冪根を冪根に移す（3-10 体論I の Theorem 6.2-1）。よって <InlineMath math="|\sigma(\alpha)| \leq 1" /> である。積 <InlineMath math="\displaystyle N = \prod_{\sigma} \sigma(\alpha)" /> は代数的整数で、ガロア群で不変だから有理数であり、整数である。<InlineMath math="|N| < 1" /> だから <InlineMath math="N = 0" />、よって <InlineMath math="\alpha = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題から、共役類の大きさが素数の冪であるとき、単純群ではありえないことが分かります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (素数冪の共役類)">
                <p><InlineMath math="G" /> の元 <InlineMath math="g" /> の共役類の大きさが、素数 <InlineMath math="p" /> の冪 <InlineMath math="p^a > 1" /> ならば、<InlineMath math="G" /> は単純群でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第二直交関係を <InlineMath math="g" /> と <InlineMath math="e" /> に適用すると</p>
                <BlockMath math="0 = \sum_{\chi} \chi(e) \, \chi(g) = 1 + \sum_{\chi \neq 1} \chi(e) \, \chi(g)" />
                <p className="mt-2">である。<InlineMath math="p" /> が <InlineMath math="\chi(e)" /> を割らない非自明な <InlineMath math="\chi" /> のすべてで <InlineMath math="\chi(g) = 0" /> とすると、<InlineMath math="1 = -p \beta" />（<InlineMath math="\beta" /> は代数的整数）の形になり、<InlineMath math="-1/p" /> が代数的整数となって矛盾する。よって <InlineMath math="p \nmid \chi(e)" />、<InlineMath math="\chi(g) \neq 0" /> となる非自明な既約指標がある。</p>
                <p className="mt-2">Lemma 5.1-1 により、<InlineMath math="g" /> はその表現 <InlineMath math="\rho" /> でスカラーとして作用する。<InlineMath math="G" /> が単純ならば、<InlineMath math="\rho" /> の核は自明なので、<InlineMath math="\rho(g)" /> がすべての <InlineMath math="\rho(h)" /> と可換であることから <InlineMath math="g" /> は中心に属する。これは共役類の大きさが <InlineMath math="1" /> より大きいことに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の仮定は、群の元を具体的に数えなくても、類の大きさの一覧だけで確かめられます。逆に言えば、単純群の類の大きさには、1 以外の素数の冪が現れてはいけないことになります。これは強い制約です。実際の単純群で、この制約が守られていることを見ておきます。</p>

            <ContentBox type="example" title="Example 5.1-1 (5次交代群の共役類)">
                <p><InlineMath math="A_5" /> の共役類の大きさは <InlineMath math="1, 15, 20, 12, 12" /> である。<InlineMath math="1" /> 以外に素数の冪はない。単純群 <InlineMath math="A_5" /> で定理の仮定が満たされないことと合っている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可解性の証明</h2>

            <p className="leading-relaxed">定理を使えば、位数が <InlineMath math="p^a q^b" /> の群には単純なものがほとんどないことが分かります。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (バーンサイドの定理)">
                <p><InlineMath math="p, q" /> を素数とする。位数が <InlineMath math="p^a q^b" /> の有限群は可解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>位数に関する帰納法で示す。自明でない真の正規部分群 <InlineMath math="N" /> があれば、<InlineMath math="N" /> と <InlineMath math="G/N" /> は帰納法により可解で、<InlineMath math="G" /> も可解である（3-8 群論II の Theorem 6.3-2）。</p>
                <p className="mt-2">そこで <InlineMath math="G" /> を単純とする。可換ならば可解である。非可換とする。<InlineMath math="a, b" /> の一方が <InlineMath math="0" /> ならば <InlineMath math="G" /> は素数冪位数の群で、冪零だから可解である（3-8 群論II の Theorem 6.4-2、3-8 群論II の Proposition 6.4-1）。<InlineMath math="a, b \geq 1" /> とし、<InlineMath math="Q" /> をシロー <InlineMath math="q" /> 部分群、<InlineMath math="g \neq e" /> を <InlineMath math="Q" /> の中心の元とする。<InlineMath math="C_G(g)" /> は <InlineMath math="Q" /> を含むので、<InlineMath math="g" /> の共役類の大きさは <InlineMath math="p" /> の冪である。非可換単純群の中心は自明だから、この大きさは <InlineMath math="1" /> より大きい。これは Theorem 5.1-1 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の構造を振り返ります。指標の直交関係は「和が 0」という等式を与え、代数的整数の性質は、その等式が成り立つためには特別な指標が必要であることを示しました。特別な指標があると、ある元がスカラーとして作用し、正規部分群の存在に結びつきます。定理がどこまで及ぶのかを、位数の小さい群で確かめておきます。</p>

            <ContentBox type="example" title="Example 5.1-2 (位数の小さい群)">
                <p>位数 <InlineMath math="60 = 2^2 \cdot 3 \cdot 5" /> は素因数が3種類であり、定理の対象でない。実際 <InlineMath math="A_5" /> は非可換単純群である。定理は、素因数が2種類以下の群には非可換単純群がないことを述べており、<InlineMath math="60" /> より小さい位数の群はすべて可解である。</p>
            </ContentBox>

            <p className="leading-relaxed">このように、指標の整数性という数論的な性質が、群の構造の定理を導きました。次の節では、別の定理を指標で証明します。</p>

            <ContentBox type="remark" title="奇数位数定理">
                <p>ファイトとトンプソンは1963年に、位数が奇数の有限群はすべて可解であることを証明しました。証明は250ページを超え、指標理論が本質的な役割を果たしています。この定理は、有限単純群の分類に向けた大きな一歩になりました。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の方法は、群の位数という粗い情報から、群の構造を引き出すものでした。同じように指標の値の整数性と直交関係を組み合わせる議論は、有限単純群の研究で繰り返し使われています。指標表を書き下せなくても、指標がもつ代数的な性質だけで結論が出る点が特徴です。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次数と類の大きさが互いに素ならば、指標の値は <InlineMath math="0" /> か、作用はスカラーである。</li>
                    <li>大きさが素数冪（<InlineMath math="1" /> より大）の共役類をもつ群は、単純でない（Theorem 5.1-1）。</li>
                    <li>位数が <InlineMath math="p^a q^b" /> の群は可解である（Theorem 5.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
