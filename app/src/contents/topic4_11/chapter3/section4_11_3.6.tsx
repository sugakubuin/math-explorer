import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ArtinSchreierExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">クンマー理論では、標数が次数を割る場合を除きました。標数 <InlineMath math="p" /> では <InlineMath math="x^p - a" /> が重根をもつので、<InlineMath math="p" /> 乗根の添加はガロア拡大を与えないからです。</p>

            <p className="leading-relaxed">代わりに使うのが、<InlineMath math="x^p - x - a" /> の根です。掛け算の代わりに足し算で、クンマー理論と平行な理論ができます。以下、<InlineMath math="F" /> は標数 <InlineMath math="p" /> の体とし、<InlineMath math="\wp(x) = x^p - x" /> とおきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アルティン・シュライアー拡大</h2>

            <p className="leading-relaxed"><InlineMath math="\wp" /> は加法群の準同型で、核は素体 <InlineMath math="\mathbb{F}_p" /> です。冪乗の写像の核が 1 の冪根だったことと対応しています。しかも <InlineMath math="\mathbb{F}_p" /> はいつでも <InlineMath math="F" /> に含まれるので、追加の仮定が要りません。</p>

            <ContentBox type="definition" title="Definition 3.6-1 (アルティン・シュライアー拡大)">
                <p><InlineMath math="a \in F" /> に対して、方程式 <InlineMath math="x^p - x = a" /> の根 <InlineMath math="\alpha" /> を添加した拡大 <InlineMath math="F(\alpha)" /> を<b>アルティン・シュライアー拡大（Artin–Schreier extension）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.6-1 (2 元体上の例)">
                <p><InlineMath math="F = \mathbb{F}_2" />、<InlineMath math="a = 1" /> とする。<InlineMath math="\wp(\mathbb{F}_2) = \lbrace 0 \rbrace" /> なので <InlineMath math="1 \notin \wp(F)" /> で、<InlineMath math="x^2 + x + 1" /> は既約である。根 <InlineMath math="\alpha" /> により <InlineMath math="F(\alpha) = \mathbb{F}_4" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">根は 1 つ見つかれば、残りは <InlineMath math="1" /> ずつずらして得られます。そのため 1 つの根を添加すれば分解体になり、次数 <InlineMath math="p" /> の巡回拡大がすべてこの形で書けます。</p>

            <ContentBox type="theorem" title={<span>Theorem 3.6-1 (<InlineMath math="p" /> 次巡回拡大の記述)</span>}>
                <p>(1) <InlineMath math="a \in F \setminus \wp(F)" /> とすると、<InlineMath math="x^p - x - a" /> は既約で、根 <InlineMath math="\alpha" /> について <InlineMath math="F(\alpha)/F" /> は <InlineMath math="p" /> 次巡回拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="K/F" /> が <InlineMath math="p" /> 次巡回拡大ならば、<InlineMath math="K = F(\alpha)" />、<InlineMath math="\wp(\alpha) \in F" /> となる <InlineMath math="\alpha" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x^p - x - a" /> の根は <InlineMath math="\alpha + i" />（<InlineMath math="i \in \mathbb{F}_p" />）で、相異なる。よって <InlineMath math="F(\alpha)/F" /> はガロア拡大で、<InlineMath math="\sigma \mapsto \sigma(\alpha) - \alpha" /> はガロア群から <InlineMath math="\mathbb{F}_p" /> への単射準同型である。像が自明なら <InlineMath math="\alpha \in F" /> となり <InlineMath math="a \in \wp(F)" /> になるので、像は <InlineMath math="\mathbb{F}_p" /> 全体である。よって次数は <InlineMath math="p" /> で、多項式は既約である。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma" /> を生成元とする。<InlineMath math="\mathrm{Tr}_{K/F}(-1) = -p = 0" /> なので、加法版の定理90（3-10 体論I の Theorem 5.6-2）により <InlineMath math="\sigma(\alpha) - \alpha = 1" /> となる <InlineMath math="\alpha" /> がある。<InlineMath math="\sigma(\wp(\alpha)) = \wp(\alpha + 1) = \wp(\alpha)" /> なので <InlineMath math="\wp(\alpha) \in F" /> である。<InlineMath math="\alpha \notin F" /> なので <InlineMath math="K = F(\alpha)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">クンマー理論で <InlineMath math="n" /> 乗倍の違いが同じ拡大を与えたように、ここでは <InlineMath math="\wp" /> の像の違いが同じ拡大を与えます。</p>

            <ContentBox type="example" title={<span>Example 3.6-2 (<InlineMath math="\wp(F)" /> の差)</span>}>
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> では <InlineMath math="t" /> と <InlineMath math="t^p = t + \wp(t)" /> は同じ拡大を与える。<InlineMath math="\alpha" /> が <InlineMath math="\wp(\alpha) = t" /> の根なら、<InlineMath math="\wp(\alpha + t) = t^p" /> だからである。また <InlineMath math="t \notin \wp(F)" /> なので、<InlineMath math="x^p - x - t" /> は既約である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分類定理</h2>

            <p className="leading-relaxed">指数が <InlineMath math="p" /> のアーベル拡大、すなわち基本アーベル <InlineMath math="p" /> 拡大の全体も、クンマー理論と同じ形で分類できます。</p>

            <ContentBox type="theorem" title="Theorem 3.6-2 (アルティン・シュライアーの分類)">
                <p>加法部分群 <InlineMath math="\Delta" />（<InlineMath math="\wp(F) \subset \Delta \subset F" />、<InlineMath math="\Delta / \wp(F)" /> は有限）に対して <InlineMath math="K_\Delta = F(\wp^{-1}(\Delta))" /> とする。このとき次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{Gal}(K_\Delta / F) \cong \mathrm{Hom}(\Delta / \wp(F), \mathbb{F}_p)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Delta \mapsto K_\Delta" /> は、指数が <InlineMath math="p" /> を割る有限次アーベル拡大全体への全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\wp(\alpha) = a" /> となる <InlineMath math="\alpha" /> により、<InlineMath math="(\sigma, a) \mapsto \sigma(\alpha) - \alpha \in \mathbb{F}_p" /> が定まる。これは両側で準同型である。<InlineMath math="\sigma" /> がすべての <InlineMath math="a" /> と自明なら全生成元を固定するので <InlineMath math="\sigma = 1" />、<InlineMath math="a" /> がすべての <InlineMath math="\sigma" /> と自明なら <InlineMath math="\alpha \in F" /> で <InlineMath math="a \in \wp(F)" /> である。よって 2 つの単射が得られ、位数の比較により同型である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> を指数 <InlineMath math="p" /> の有限次アーベル拡大とし、<InlineMath math="\Delta = F \cap \wp(K)" /> とする。ガロア群を位数 <InlineMath math="p" /> の巡回群の直積に分けると、<InlineMath math="K" /> は <InlineMath math="p" /> 次巡回拡大の合成で、Theorem 3.6-1 により <InlineMath math="K = K_\Delta" /> である。<InlineMath math="\Delta" /> からの一意性は、(1) の位数の等式から Theorem 3.5-2 の証明と同じように従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分類に現れる群 <InlineMath math="F / \wp(F)" /> は、非常に大きくなることがあります。そのため、標数 <InlineMath math="p" /> の体には非常に多くの <InlineMath math="p" /> 次拡大があります。</p>

            <ContentBox type="example" title="Example 3.6-3 (有理関数体の無限に多い拡大)">
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> で、指数 <InlineMath math="m" /> が <InlineMath math="p" /> の倍数でない <InlineMath math="t^{-m}" /> たちは <InlineMath math="F / \wp(F)" /> で一次独立である。実際、その <InlineMath math="0" /> でない一次結合 <InlineMath math="f" /> が <InlineMath math="g^p - g" /> なら、<InlineMath math="g" /> の極は <InlineMath math="t = 0" /> だけで、<InlineMath math="f" /> の極の位数は <InlineMath math="p" /> の倍数になり矛盾する。したがって <InlineMath math="\mathrm{Gal}(F(\wp^{-1}(\Delta))/F) \cong (\mathbb{Z}/p)^k" /> となる拡大が、任意の <InlineMath math="k" /> について存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">次数が <InlineMath math="p^k" /> の巡回拡大には、さらに別の道具が必要です。その道具の名前を紹介しておきます。</p>

            <ContentBox type="remark" title="ヴィット・ベクトル">
                <p>位数 <InlineMath math="p^k" />（<InlineMath math="k \geq 2" />）の巡回拡大は、<InlineMath math="x^p - x = a" /> を何段も重ねる必要があります。これをまとめて扱うのがヴィット・ベクトルの理論です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、正規閉包、合成体、ノルムとトレース、冪根の理論を整えました。次の章では、有限次という制限を外し、無限次のガロア拡大を扱います。</p>

            <ContentBox type="note" title="§3.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>標数 <InlineMath math="p" /> の <InlineMath math="p" /> 次巡回拡大は、<InlineMath math="x^p - x - a" />（<InlineMath math="a \notin \wp(F)" />）の根で生成される。</li>
                    <li>指数 <InlineMath math="p" /> の有限次アーベル拡大は <InlineMath math="\Delta / \wp(F)" /> と 1 対 1 に対応する。</li>
                    <li>ガロア群は <InlineMath math="\mathrm{Hom}(\Delta / \wp(F), \mathbb{F}_p)" /> と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
