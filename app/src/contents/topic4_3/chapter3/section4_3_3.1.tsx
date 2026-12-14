import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfWeierstrassP() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">位数 <InlineMath math="1" /> の楕円関数はないので、最も簡単な楕円関数は位数 <InlineMath math="2" /> です。本節では、格子点に2位の極をもつワイエルシュトラスの <InlineMath math="\wp" /> 関数を、無限和で構成します。</p>

            <p className="leading-relaxed">まず収束の判定法を用意し、次に定義を述べ、最後に項別微分で導関数を求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">周期関数を作る素朴な方法は、1つの関数を周期ずつ平行移動して、すべて足し合わせることです。足した結果は、添字をずらしても変わらないように見えるからです。問題は、無限個の和が収束するかどうかです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">格子の上の級数</h2>
            <p className="leading-relaxed">各格子点に極 <InlineMath math="(z - \omega)^{-2}" /> を置いて足し合わせたいのですが、その収束を判定する必要があります。基本になるのは次の補題です。以下、<InlineMath math="\displaystyle \sum'" /> は <InlineMath math="\omega \in \Lambda \setminus \{0\}" /> にわたる和を表します。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (格子上の級数の収束)">
                <p>実数 <InlineMath math="s" /> に対し、<InlineMath math="\displaystyle \sum'|\omega|^{-s}" /> が収束することと <InlineMath math="s > 2" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega = m\omega_1 + n\omega_2" /> のうち <InlineMath math="\max(|m|, |n|) = N" /> となるものは <InlineMath math="8N" /> 個ある。この点は <InlineMath math="N" /> 倍の平行四辺形の周上にあるので、定数 <InlineMath math="0 < c \le C" /> があって <InlineMath math="cN \le |\omega| \le CN" /> である。よって級数は <InlineMath math="\displaystyle \sum_N 8N\cdot N^{-s}" /> と同時に収束・発散する。これは <InlineMath math="s - 1 > 1" /> のときに限り収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">指数 <InlineMath math="2" /> はちょうど境界で、<InlineMath math="(z - \omega)^{-2}" /> の和は絶対収束しません。そこで、各項から <InlineMath math="\omega^{-2}" /> を引いて、減り方を速くします。</p>

            <ContentBox type="definition" title={<span>Definition 3.1-1 (ワイエルシュトラスの <InlineMath math="\wp" /> 関数)</span>}>
                <p>格子 <InlineMath math="\Lambda" /> に対し、次で定まる関数を<b>ワイエルシュトラスの <InlineMath math="\wp" /> 関数</b>（ペー関数）という。格子を明示するときは <InlineMath math="\wp(z; \Lambda)" /> と書く。</p>
                <BlockMath math="\wp(z) = \frac{1}{z^2} + {\sum}'\left(\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2}\right)" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (相似な格子)">
                <p><InlineMath math="\alpha \ne 0" /> に対し、格子 <InlineMath math="\alpha\Lambda" /> の和を <InlineMath math="\alpha\omega" /> で添字づけると、次の同次性が得られる。</p>
                <BlockMath math="\wp(\alpha z; \alpha\Lambda) = \alpha^{-2}\,\wp(z; \Lambda)" />
                <p>この等式は、次の定理で絶対収束を示せば正当化される。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定義の級数が収束することは、定義に先立って確かめておくべきことです。補正項の役割に注目して、証明を追ってください。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">収束の証明</h2>

            <ContentBox type="theorem" title={<span>Theorem 3.1-1 (<InlineMath math="\wp" /> の収束)</span>}>
                <p>定義の級数は、<InlineMath math="\mathbb{C} \setminus \Lambda" /> のコンパクト集合上で絶対かつ一様に収束する。<InlineMath math="\wp" /> は <InlineMath math="\mathbb{C}" /> 上の有理型関数で、極は格子点だけであり、各極は2位で主要部は <InlineMath math="(z - \omega)^{-2}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|z| \le R" /> とし、<InlineMath math="|\omega| \ge 2R" /> の項を評価する。<InlineMath math="|z - \omega| \ge |\omega|/2" />、<InlineMath math="|2\omega - z| \le 5|\omega|/2" /> より</p>
                <BlockMath math="\begin{aligned} \left|\frac{1}{(z - \omega)^2} - \frac{1}{\omega^2}\right| &= \frac{|z|\,|2\omega - z|}{|\omega|^2|z - \omega|^2} \\ &\le \frac{10R}{|\omega|^3} \end{aligned}" />
                <p>となる。Lemma 3.1-1 とワイエルシュトラスの <InlineMath math="M" /> 判定法により、<InlineMath math="|\omega| \ge 2R" /> の部分は <InlineMath math="|z| \le R" /> で一様収束し、正則関数を定める。残りは有限個の有理関数の和である。よって主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一様収束するので、項別に微分できます（4-2 複素解析II の Theorem 4.3-1）。</p>

            <ContentBox type="corollary" title={<span>Corollary 3.1-1 (<InlineMath math="\wp" /> の導関数)</span>}>
                <p><InlineMath math="\wp'" /> は次の級数で表され、<InlineMath math="\mathbb{C} \setminus \Lambda" /> のコンパクト集合上で絶対一様収束する。</p>
                <BlockMath math="\wp'(z) = -2\sum_{\omega \in \Lambda}\frac{1}{(z - \omega)^3}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正則関数の一様収束級数は項別微分できる。絶対収束は Lemma 3.1-1 の <InlineMath math="s = 3" /> の場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">こちらの級数には <InlineMath math="\omega = 0" /> の項も含まれ、補正は不要です。</p>

            <p className="leading-relaxed">導関数の級数は形がそろっているので、格子の対称性が見やすくなっています。原点を含むすべての格子点が、同じ役割をもちます。</p>

            <ContentBox type="example" title="Example 3.1-2 (実数値)">
                <p>長方形の格子 <InlineMath math="a\mathbb{Z} + ib\mathbb{Z}" />（<InlineMath math="a, b > 0" />）は複素共役で不変である。よって <InlineMath math="\overline{\wp(z)} = \wp(\overline{z})" /> で、<InlineMath math="\wp" /> は実軸上で実数値をとる。<InlineMath math="z \to +0" /> では <InlineMath math="\wp(z) \to +\infty" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="収束させるための定数">
                <p>引き去った <InlineMath math="\omega^{-2}" /> は定数なので、極の位置や主要部を変えません。変わるのは級数の収束だけです。同じ考え方は、複素解析のミッタク＝レフラーの定理（4-2 複素解析II の Theorem 7.4-1）の特別な場合です。指定した主要部をもつ関数を作るときの、標準的な手法といえます。</p>
            </ContentBox>
            <p className="leading-relaxed">補正項を引くという工夫で、格子点に2位の極をもつ有理型関数が得られました。ただし、補正のために周期性は自明でなくなっています。次節でこれを示します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle \sum'|\omega|^{-s}" /> は <InlineMath math="s > 2" /> のときに限り収束する（Lemma 3.1-1）。</li>
                    <li><InlineMath math="\wp" /> は格子点に2位の極をもつ有理型関数である（Definition 3.1-1、Theorem 3.1-1）。</li>
                    <li><InlineMath math="\wp'" /> は <InlineMath math="\displaystyle -2\sum(z - \omega)^{-3}" /> で表される（Corollary 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
