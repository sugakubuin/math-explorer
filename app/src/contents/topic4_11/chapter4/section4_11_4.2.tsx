import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function KrullTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節の「近似」を位相の言葉にします。有限次部分体の上で一致する自己同型を「近い」とみなします。部分体を大きくするほど、近いという条件は厳しくなります。</p>

            <p className="leading-relaxed">こうすると、固定体が同じになる部分群の違いは、位相的な閉包の違いとして理解できます。以下、<InlineMath math="K/F" /> はガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">クルル位相</h2>

            <p className="leading-relaxed">位相と群の構造はばらばらでは役に立ちません。積をとる操作と逆元をとる操作が連続である、という形で両立させます。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (位相群とクルル位相)">
                <p>群であり位相空間でもある <InlineMath math="G" /> で、積 <InlineMath math="G \times G \to G" /> と逆元をとる写像が連続なものを<b>位相群</b>という。</p>
                <p className="mt-2">ガロア群 <InlineMath math="G = \mathrm{Gal}(K/F)" /> の部分集合で、<InlineMath math="\sigma \mathrm{Gal}(K/E)" />（<InlineMath math="\sigma \in G" />、<InlineMath math="E" /> は有限次ガロア部分拡大）の形の集合の合併となるものを開集合とする位相を<b>クルル位相（Krull topology）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (近傍の意味)">
                <p><InlineMath math="\tau \in \sigma \mathrm{Gal}(K/E)" /> は、<InlineMath math="\tau" /> と <InlineMath math="\sigma" /> が <InlineMath math="E" /> 上一致することと同じである。Example 4.1-2 の群では、<InlineMath math="\sigma" /> の基本近傍は最初の有限個の符号が <InlineMath math="\sigma" /> と同じ元の全体である。</p>
            </ContentBox>

            <p className="leading-relaxed">この位相では、有限次部分体を固定する部分群の剰余類が、開集合の基になります。これが実際に位相を与え、群の演算と両立することを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (クルル位相の基本性質)">
                <p><InlineMath math="G" /> はクルル位相で位相群になる。さらにハウスドルフで完全不連結であり、各 <InlineMath math="\mathrm{Gal}(K/E)" />（<InlineMath math="E" /> は有限次ガロア部分拡大）は開かつ閉な正規部分群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>開基：<InlineMath math="\rho \in \sigma \mathrm{Gal}(K/E_1) \cap \tau \mathrm{Gal}(K/E_2)" /> なら、<InlineMath math="\rho \mathrm{Gal}(K/E_1 E_2)" /> はこの共通部分に含まれる。<InlineMath math="\mathrm{Gal}(K/E)" /> は制限写像の核なので正規部分群である。</p>
                <p className="mt-2">連続性：<InlineMath math="N = \mathrm{Gal}(K/E)" /> の正規性から <InlineMath math="(\sigma N)(\tau N) = \sigma \tau N" />、<InlineMath math="(\sigma N)^{-1} = \sigma^{-1} N" /> である。</p>
                <p className="mt-2">閉であること：<InlineMath math="N" /> の補集合は、ほかの剰余類の合併なので開である。</p>
                <p className="mt-2"><InlineMath math="\sigma \neq \tau" /> なら、ある <InlineMath math="E" /> の上で異なるので、<InlineMath math="\sigma N" /> と <InlineMath math="\tau N" /> は交わらない開かつ閉な集合である。よってハウスドルフで、連結部分集合は 1 点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限次の場合には、全体の体を固定する部分群が単位群なので、すべての点が開集合になります。位相は何も情報を加えず、有限次の理論はそのまま残ります。</p>

            <ContentBox type="example" title="Example 4.2-2 (有限次の場合)">
                <p><InlineMath math="[K : F] < \infty" /> なら <InlineMath math="E = K" /> がとれ、<InlineMath math="\mathrm{Gal}(K/K) = \lbrace 1 \rbrace" /> が開集合になる。よって <InlineMath math="G" /> は離散位相をもつ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性</h2>

            <p className="leading-relaxed">無限次のガロア群は、離散的ではありませんがコンパクトです。有限群の直積の閉部分集合になるからです。この性質が基本定理の鍵になります。</p>

            <ContentBox type="theorem" title="Theorem 4.2-2 (ガロア群のコンパクト性)">
                <p><InlineMath math="G = \mathrm{Gal}(K/F)" /> はクルル位相でコンパクトである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限次ガロア部分拡大 <InlineMath math="E" /> の全体にわたる直積 <InlineMath math="\displaystyle P = \prod_E \mathrm{Gal}(E/F)" />（各因子は離散）への写像 <InlineMath math="\iota(\sigma) = (\sigma|_E)_E" /> を考える。Theorem 4.1-2 により <InlineMath math="\iota" /> は単射で、像は整合的な族の全体である。</p>
                <p className="mt-2">像が閉であること：整合的でない族では、ある <InlineMath math="E \subset E'" /> で <InlineMath math="\sigma_{E'}|_E \neq \sigma_E" /> となり、この 2 成分を固定した開集合は像と交わらない。</p>
                <p className="mt-2">同相であること：<InlineMath math="\iota(\sigma \mathrm{Gal}(K/E))" /> は、像の中で <InlineMath math="E" /> 成分を固定した開集合であり、直積位相の開基はこの形の有限個の共通部分である。</p>
                <p className="mt-2">チコノフの定理（2-5 位相空間論 の Theorem 7.4-1）により <InlineMath math="P" /> はコンパクトなので、閉部分集合である像もコンパクトである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">コンパクト性から、開部分群は指数が有限になります。開部分群の剰余類が全体を覆う開被覆になり、有限個で足りるからです。</p>

            <ContentBox type="corollary" title="Corollary 4.2-1 (開部分群の指数)">
                <p><InlineMath math="G" /> の部分群 <InlineMath math="H" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="H" /> が開なら、閉で指数が有限である。</p>
                <p className="mt-2">(2) <InlineMath math="H" /> が閉で指数が有限なら、開である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="G" /> は剰余類 <InlineMath math="g H" /> の非交和で、各剰余類は開である。コンパクト性から有限個で覆えるので指数は有限で、<InlineMath math="H" /> の補集合は開である。</p>
                <p className="mt-2">(2) 補集合は有限個の閉集合 <InlineMath math="g H" /> の合併なので閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">位相を入れることで、前の節の反例が説明できます。固定体が同じ 2 つの部分群は、閉包が一致していたのです。</p>

            <ContentBox type="example" title="Example 4.2-3 (稠密な部分群)">
                <p>§4.1 の <InlineMath math="H = \lbrace \varphi^m \rbrace" /> は、任意の基本近傍 <InlineMath math="\tau \mathrm{Gal}(K/\mathbb{F}_{p^{3^n}})" /> と交わる。有限体の上では <InlineMath math="\tau" /> はフロベニウスの冪だからである。よって <InlineMath math="H" /> は稠密で、<InlineMath math="H \neq G" /> なので閉でない。</p>
            </ContentBox>

            <p className="leading-relaxed">ガロア群は、コンパクトで、連結な部分が 1 点だけという特徴をもちます。このような群の抽象的な特徴づけに触れておきます。</p>

            <ContentBox type="remark" title="コンパクト群としてのガロア群">
                <p>コンパクト性は「有限性」の代わりになる性質です。開被覆から有限個を選べるので、有限群の議論の多くがそのまま通用します。このような群の構造を次の節で整理します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、クルル位相を定義し、ガロア群がコンパクトであることを示しました。次の節では、有限群の逆極限という別の見方を与えます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>クルル位相の開基は、剰余類 <InlineMath math="\sigma \mathrm{Gal}(K/E)" /> である。</li>
                    <li>ガロア群はハウスドルフ、コンパクト、完全不連結な位相群である。</li>
                    <li>開部分群は閉で指数有限である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
