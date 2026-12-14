import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">特異点の中にも、比較的よい性質をもつものと、そうでないものがあります。尖点曲線では、<InlineMath math="y/x" /> という関数が原点の近くで有界のように振る舞うのに、正則になりません。</p>

            <p className="leading-relaxed">このような「本来あるべき関数の欠け」がないことを、局所環が整閉であるという条件で表します。この条件を満たすものが正規多様体で、任意の多様体は正規なものに「直す」ことができます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規多様体</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (正規多様体)">
                <p>既約な準射影多様体 <InlineMath math="X" /> が、すべての点の局所環 <InlineMath math="\mathcal{O}_{X,a}" /> が整閉整域であるとき、<b>正規</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (正規と非正規)">
                <p>アフィンの場合、<InlineMath math="X" /> が正規であることは <InlineMath math="k[X]" /> が整閉整域であることと同じである（4-12 可換環論 の Theorem 4.4-3）。標数が <InlineMath math="2" /> でないとき <InlineMath math="k[x, y, z]/(x y - z^2)" /> は整閉だが特異である。<InlineMath math="k[x, y]/(y^2 - x^3)" /> は整閉でない。</p>
                <p className="mt-2">前者は <InlineMath math="A = k[s^2, s t, t^2]" /> と同型である。<InlineMath math="A" /> の商体の元が <InlineMath math="A" /> 上整なら、整閉整域 <InlineMath math="k[s, t]" /> に入る。それは <InlineMath math="(s, t) \mapsto (-s, -t)" /> で不変なので偶数次の項だけからなり、<InlineMath math="A" /> に入る。</p>
            </ContentBox>

            <p className="leading-relaxed">正規性は、非特異性とどのような関係にあるでしょうか。非特異な多様体は正規です。逆は一般には成り立ちませんが、曲線では成り立ちます。つまり曲線の場合、正規にすれば特異点はすべて消えます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (正規と非特異)">
                <p>(1) 非特異な多様体は正規である。</p>
                <p className="mt-2">(2) 既約な曲線（<InlineMath math="1" /> 次元）では、正規であることと非特異であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 正則局所環は一意分解整域で（4-12 可換環論 の Theorem 8.4-4）、一意分解整域は整閉である。</p>
                <p className="mt-2">(2) <InlineMath math="1" /> 次元のネーター局所整域では、整閉であることと DVR であることは同値で（4-12 可換環論 の Theorem 5.2-1）、DVR は <InlineMath math="1" /> 次元の正則局所環である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉包の有限性と正規化</h2>

            <p className="leading-relaxed">そこで、整閉でない多様体に対して、整閉包を座標環とする多様体を作りたくなります。しかし代数幾何の対象になるには、整閉包が有限生成でなければなりません。これは一般の環では成り立たない性質です。</p>

            <p className="leading-relaxed">体上有限生成な整域では成り立つことを、正規化定理で多項式環に帰着させて示します。正の標数で現れる非分離拡大の扱いが、証明の要です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (整閉包の有限性)">
                <p><InlineMath math="A" /> を <InlineMath math="k" /> 上有限生成な整域、<InlineMath math="L" /> を <InlineMath math="A" /> の商体の有限次拡大とする。<InlineMath math="L" /> における <InlineMath math="A" /> の整閉包 <InlineMath math="B" /> は、有限生成 <InlineMath math="A" /> 加群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ネーター正規化定理により、<InlineMath math="A" /> は多項式環 <InlineMath math="R = k[t_1, \ldots, t_d]" /> 上有限なので、<InlineMath math="R" /> の <InlineMath math="L" /> における整閉包が有限生成 <InlineMath math="R" /> 加群であればよい。<InlineMath math="L" /> の正規閉包 <InlineMath math="M" /> をとり、自己同型の固定体を <InlineMath math="P" /> とすると、<InlineMath math="P" /> は <InlineMath math="k(t)" /> 上純非分離で、<InlineMath math="M/P" /> は分離的である（4-11 体論II の Theorem 2.3-3）。<InlineMath math="k" /> は完全体なので、ある <InlineMath math="q = p^e" /> で <InlineMath math="P \subset k(t_1^{1/q}, \ldots, t_d^{1/q})" /> となる。<InlineMath math="R' = k[t^{1/q}]" /> は多項式環で <InlineMath math="R" /> 上有限である。合成体 <InlineMath math="M' = M(t^{1/q})" /> は <InlineMath math="k(t^{1/q})" /> の有限次分離拡大なので、<InlineMath math="R'" /> の <InlineMath math="M'" /> での整閉包は有限生成 <InlineMath math="R'" /> 加群である（4-12 可換環論 の Theorem 2.4-2）。これは <InlineMath math="R" /> 上も有限で、<InlineMath math="R" /> の <InlineMath math="L" /> での整閉包はその部分加群である。<InlineMath math="R" /> はネーター環なので、有限生成である。標数 <InlineMath math="0" /> では <InlineMath math="P = k(t)" /> でよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限性がわかれば、整閉包に対応するアフィン多様体が定まります。これが正規化です。単に存在するだけでなく、正規な多様体からの像が稠密な射がすべてここを通るという意味で、元の多様体に最も近い正規な多様体です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-3 (正規化の存在と普遍性)">
                <p><InlineMath math="X" /> を既約なアフィン多様体とする。<InlineMath math="k[X]" /> の整閉包を座標環とするアフィン多様体 <InlineMath math="\tilde{X}" /> と射 <InlineMath math="\nu : \tilde{X} \to X" /> がある。<InlineMath math="\nu" /> は双有理で全射である。正規なアフィン多様体 <InlineMath math="Z" /> からの像が稠密な射は、<InlineMath math="\nu" /> を一意に通る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整閉包 <InlineMath math="B" /> は有限生成 <InlineMath math="k" /> 代数で被約なので、Theorem 2.3-3 により <InlineMath math="\tilde{X}" /> がある。商体が同じなので双有理で、整拡大では素イデアルが持ち上がるので全射である。<InlineMath math="Z \to X" /> の引き戻し <InlineMath math="k[X] \to k[Z]" /> は単射で、商体の埋め込みに延びる。<InlineMath math="B" /> の元は <InlineMath math="k[X]" /> 上整なので、像は <InlineMath math="k[Z]" /> 上整で、<InlineMath math="k[Z]" /> は整閉だから <InlineMath math="k[Z]" /> に入る。よって <InlineMath math="B \to k[Z]" /> があり、対応する射が求めるものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">抽象的な構成ですが、曲線の例では媒介変数表示として具体的に書けます。特異点の上に何個の点があるかに注目してください。</p>

            <ContentBox type="example" title="Example 4.4-2 (尖点と結節点の正規化)">
                <p><InlineMath math="V(y^2 - x^3)" /> の正規化は <InlineMath math="\mathbb{A}^1 \ni t \mapsto (t^2, t^3)" />、<InlineMath math="V(y^2 - x^2(x+1))" /> の正規化は <InlineMath math="\mathbb{A}^1 \ni t \mapsto (t^2 - 1, t (t^2 - 1))" /> である。結節点の原像は <InlineMath math="t = \pm 1" /> の 2 点である。</p>
            </ContentBox>

            <p className="leading-relaxed">尖点の上には 1 点、結節点の上には 2 点がありました。結節点で交差していた 2 本の枝が、正規化で別々の点に分かれます。特異点の形との関係をまとめておきます。</p>

            <ContentBox type="remark" title="正規化と特異点">
                <p>曲線では正規化が特異点を解消します。曲面以上では、正規化しても特異点は残ることがあります。2 次の錐の頂点がその例です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、正規多様体を定義し、整閉包の有限性から正規化を構成しました。次の節では、特異点を解消する別の方法であるブローアップを扱います。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規多様体は、すべての局所環が整閉な多様体である。</li>
                    <li>非特異なら正規で、曲線では同値である。</li>
                    <li>整閉包は有限生成で、正規化が存在して普遍性をもつ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
