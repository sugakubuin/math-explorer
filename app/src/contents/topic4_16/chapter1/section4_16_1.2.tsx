import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimePowerUnitGroup() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、乗法群の構造は素数の冪を法とする場合に帰着しました。素数そのものを法とするときは、乗法群は巡回群でした。冪に上げるとどうなるでしょうか。奇素数の場合は巡回群のままですが、2の場合だけは事情が異なります。この節では、二項定理で指数の上がり方を追うことで、構造を完全に決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">奇素数の冪の乗法群</h2>

            <p className="leading-relaxed">鍵になるのは、<InlineMath math="1" /> に近い元を <InlineMath math="p" /> 乗すると、<InlineMath math="1" /> との差が <InlineMath math="p" /> の冪としてちょうど1段深くなることです。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (冪乗と割り切る深さ)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="k \geq 1" />、<InlineMath math="p \nmid u" /> とする。<InlineMath math="a = 1 + p^k u" /> ならば、<InlineMath math="p" /> で割り切れないある整数 <InlineMath math="v" /> があって、次が成り立つ。</p>
                <BlockMath math="a^p = 1 + p^{k+1} v" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>二項定理により</p>
                <BlockMath math="a^p = 1 + p^{k+1} u + \sum_{j=2}^{p} \binom{p}{j} p^{kj} u^j" />
                <p className="mt-2">である。<InlineMath math="2 \leq j < p" /> では二項係数が <InlineMath math="p" /> で割り切れるので、項の指数は <InlineMath math="kj + 1 \geq k + 2" /> 以上である。<InlineMath math="j = p" /> の項の指数は <InlineMath math="kp \geq 3k \geq k + 2" /> である。よって和は <InlineMath math="p^{k+2}" /> で割り切れ、<InlineMath math="v \equiv u \pmod p" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="p = 2" /> では <InlineMath math="j = p" /> の項の評価が崩れます。この違いが、後で2の冪の場合を特別にします。まず奇素数の場合の結論を述べます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (奇素数の冪の原始根)">
                <p><InlineMath math="p" /> を奇素数、<InlineMath math="e \geq 1" /> とする。<InlineMath math="(\mathbb{Z}/p^e\mathbb{Z})^{\times}" /> は、位数 <InlineMath math="p^{e-1}(p-1)" /> の巡回群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 1.2-1 をくり返し使うと <InlineMath math="(1+p)^{p^{j}} = 1 + p^{j+1} v_j" />（<InlineMath math="p \nmid v_j" />）となるので、<InlineMath math="1 + p" /> の位数は <InlineMath math="p^{e-1}" /> である。</p>
                <p className="mt-2">次に、素数 <InlineMath math="p" /> を法とする原始根 <InlineMath math="g" /> をとる（2-7 整数論I の Theorem 7.1-1）。<InlineMath math="g" /> の法 <InlineMath math="p^e" /> での位数は <InlineMath math="p - 1" /> の倍数だから、<InlineMath math="g" /> の適当な冪 <InlineMath math="h" /> の位数がちょうど <InlineMath math="p - 1" /> になる。可換群で位数が互いに素な2元の積の位数は位数の積だから、<InlineMath math="h(1+p)" /> の位数は <InlineMath math="p^{e-1}(p-1)" /> である。これは群の位数に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の証明は、位数が分かっている2つの元を掛け合わせて、生成元を作るものでした。そのため、原始根を1つ見つける実際の手順も与えています。素数を法とする原始根が分かれば、冪を法とする原始根はそこから作れます。小さい例で、生成元であることの確かめ方を見ます。</p>

            <ContentBox type="example" title="Example 1.2-1 (法27の原始根)">
                <p><InlineMath math="(\mathbb{Z}/27\mathbb{Z})^{\times}" /> の位数は <InlineMath math="18" /> である。<InlineMath math="2^6 = 64 \equiv 10" />、<InlineMath math="2^9 = 512 \equiv -1" /> で、どちらも <InlineMath math="1" /> でない。位数は <InlineMath math="18" /> の約数で、<InlineMath math="6" /> も <InlineMath math="9" /> も約数にもたないから <InlineMath math="18" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">位数の約数を全部調べる必要はありません。群の位数を各素因数で割った指数だけを確かめれば、原始根かどうか判定できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2の冪の乗法群</h2>

            <p className="leading-relaxed">2の冪では、法8の時点ですでに巡回群でなくなります。<InlineMath math="1, 3, 5, 7" /> はどれも2乗すると <InlineMath math="1" /> になるからです。一般の場合は、<InlineMath math="-1" /> と <InlineMath math="5" /> の2つの元で群が生成されます。</p>

            <ContentBox type="theorem" title="Theorem 1.2-2 (2の冪の乗法群)">
                <p><InlineMath math="e \geq 3" /> とする。<InlineMath math="(\mathbb{Z}/2^e\mathbb{Z})^{\times}" /> は、<InlineMath math="-1" /> が生成する位数 <InlineMath math="2" /> の群と、<InlineMath math="5" /> が生成する位数 <InlineMath math="2^{e-2}" /> の群の直積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>帰納法で <InlineMath math="5^{2^j} = 1 + 2^{j+2} u_j" />（<InlineMath math="u_j" /> は奇数）を示す。<InlineMath math="j = 0" /> は <InlineMath math="5 = 1 + 4" /> である。<InlineMath math="j" /> で正しければ</p>
                <BlockMath math="5^{2^{j+1}} = 1 + 2^{j+3} (u_j + 2^{j+1} u_j^2)" />
                <p className="mt-2">で、括弧内は奇数である。よって <InlineMath math="5" /> の位数は <InlineMath math="2^{e-2}" /> である。</p>
                <p className="mt-2"><InlineMath math="5" /> の冪はすべて <InlineMath math="4" /> で割った余りが <InlineMath math="1" /> で、<InlineMath math="-1" /> は <InlineMath math="3" /> である。よって <InlineMath math="-1" /> は <InlineMath math="5" /> の生成する群に属さない。2つの群の共通部分は単位元だけだから、積の位数は <InlineMath math="2 \cdot 2^{e-2} = 2^{e-1}" /> で、群全体の位数に一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2つの生成元による表示は、群の元を「符号」と「5の冪」の組で表すことを意味します。掛け算は、符号の積と指数の和になります。法16で具体的に書き出すと、この構造がよく分かります。</p>

            <ContentBox type="example" title="Example 1.2-2 (法16の乗法群)">
                <p><InlineMath math="5" /> の冪は <InlineMath math="1, 5, 9, 13" /> の4個で、<InlineMath math="-1" /> を掛けると <InlineMath math="15, 11, 7, 3" /> が得られる。合わせて <InlineMath math="(\mathbb{Z}/16\mathbb{Z})^{\times}" /> の8個の元がちょうど1回ずつ現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">残りの小さい場合は、法 <InlineMath math="2" /> で自明な群、法 <InlineMath math="4" /> で位数 <InlineMath math="2" /> の巡回群です。これで、素数の冪を法とするすべての乗法群の形が決まりました。</p>

            <p className="leading-relaxed">2つの定理を合わせると、任意の法 <InlineMath math="m" /> の乗法群が、前の節の分解によって巡回群の直積として具体的に書けます。可換群の基本定理が保証する分解を、整数の言葉で明示できる例になっています。</p>

            <ContentBox type="remark" title="群の分解と計算">
                <p>乗法群の構造が分かると、計算を速くできることがあります。たとえば RSA の復号では、法を2つの素数に分けて別々に計算し、中国剰余定理で合わせる方法がよく使われます。指数の大きさが半分になるので、約4倍速くなります。</p>
            </ContentBox>

            <p className="leading-relaxed">奇素数と2で結果が分かれる理由は、二項定理の最後の項の大きさにありました。素数が2だけのときに例外が現れるという現象は、整数論のさまざまな場面で繰り返し起こります。次の節では、この分類を使って、一般の法を扱います。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>奇素数では、<InlineMath math="p" /> 乗すると <InlineMath math="1" /> との差の <InlineMath math="p" /> の指数が1だけ増える。</li>
                    <li>奇素数の冪を法とする乗法群は巡回群である（Theorem 1.2-1）。</li>
                    <li><InlineMath math="e \geq 3" /> の2の冪では、<InlineMath math="-1" /> と <InlineMath math="5" /> が生成する2つの巡回群の直積である（Theorem 1.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
