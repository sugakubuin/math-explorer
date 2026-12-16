import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EmbeddingAndApplications() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ある空間をより大きな空間の「一部分」として捉えるとき、その入れ方がもとの空間の位相構造を保っていることが重要です。
                この概念を形式化したものが<strong>埋め込み</strong>です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込みの定義</h2>

            <p>
                単純な単射連続写像よりも強い条件を要求します。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (埋め込み)">
                <p>
                    写像 <InlineMath math="f: X \to Y" /> が<strong>埋め込み (Embedding)</strong> であるとは、
                    <InlineMath math="f" /> が <InlineMath math="X" /> からその像 <InlineMath math="f(X) \subset Y" /> （相対位相を入れたもの）への
                    同相写像であることをいう。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (埋め込みの例と反例)">
                <p>(1) <InlineMath math="f: \mathbb{R} \to \mathbb{R}^2" />、<InlineMath math="f(t) = (t, 0)" /> は埋め込みである。<InlineMath math="f" /> は連続な単射であり、像は <InlineMath math="\mathbb{R} \times \{0\}" /> である。逆写像は第1射影 <InlineMath math="p_1" /> の制限であり連続であるから、<InlineMath math="f" /> は <InlineMath math="\mathbb{R}" /> から像への同相写像である。</p>
                <p className="mt-2">(2) <InlineMath math="g: [0, 2\pi) \to \mathbb{R}^2" />、<InlineMath math="g(t) = (\cos t, \sin t)" /> は連続な単射であるが、埋め込みでない。像は <InlineMath math="S^1" /> であり、<InlineMath math="g" /> は <InlineMath math="[0, 2\pi)" /> から <InlineMath math="S^1" /> への連続な全単射であるが、同相写像でない（Example 4.1-3）。</p>
            </ContentBox>

            <p className="mt-4">
                つまり、「連続な単射」であり、かつ「逆写像（像から元の空間への戻し）も連続」であれば、それは埋め込みです。
                これにより、<InlineMath math="X" /> を <InlineMath math="Y" /> の中の部分空間として完全に再現できます。
            </p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">埋め込みの性質</h2>

            <p>
                埋め込みは、部分空間への包含写像と合成で閉じています。さらに、開写像あるいは閉写像であれば、連続な単射は埋め込みになります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (埋め込みの性質)">
                <p>(1) 位相空間 <InlineMath math="X" /> の部分空間 <InlineMath math="A" /> への包含写像 <InlineMath math="i: A \hookrightarrow X" /> は埋め込みである。</p>
                <p className="mt-2">(2) 埋め込み <InlineMath math="f: X \to Y" /> と <InlineMath math="g: Y \to Z" /> の合成 <InlineMath math="g \circ f" /> は埋め込みである。</p>
                <p className="mt-2">(3) 連続な単射 <InlineMath math="f: X \to Y" /> が開写像または閉写像であるならば、<InlineMath math="f" /> は埋め込みである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="i" /> は <InlineMath math="A" /> から <InlineMath math="i(A) = A" />（<InlineMath math="X" /> の部分空間）への恒等写像であり、同相写像である。</p>
                <p className="mt-2">(2) <InlineMath math="g \circ f" /> は連続な単射である。<InlineMath math="f: X \to f(X)" /> は同相写像であり、<InlineMath math="g: Y \to g(Y)" /> も同相写像である。後者の <InlineMath math="f(X)" /> への制限 <InlineMath math="g|_{f(X)}: f(X) \to g(f(X))" /> は、連続な全単射であり、逆写像は同相写像 <InlineMath math="g^{-1}: g(Y) \to Y" /> の <InlineMath math="g(f(X))" /> への制限であるから連続である（Proposition 3.3-2）。したがって <InlineMath math="g|_{f(X)}" /> は同相写像であり、合成 <InlineMath math="g|_{f(X)} \circ f: X \to g(f(X))" /> も同相写像である。<InlineMath math="g(f(X))" /> の相対位相は、<InlineMath math="Z" /> から直接誘導しても <InlineMath math="g(Y)" /> を経由して誘導しても一致する（<InlineMath math="(W \cap g(Y)) \cap g(f(X)) = W \cap g(f(X))" />）ので、<InlineMath math="g \circ f" /> は埋め込みである。</p>
                <p className="mt-2">(3) <InlineMath math="f: X \to f(X)" /> は連続な全単射である。<InlineMath math="f" /> が開写像ならば、<InlineMath math="X" /> の開集合 <InlineMath math="U" /> について <InlineMath math="f(U)" /> は <InlineMath math="Y" /> の開集合であるから、<InlineMath math="f(U) = f(U) \cap f(X)" /> は <InlineMath math="f(X)" /> の開集合である。<InlineMath math="f" /> が閉写像ならば、同様に閉集合の像が <InlineMath math="f(X)" /> の閉集合である。いずれの場合も、<InlineMath math="f: X \to f(X)" /> は開写像または閉写像であるから、Proposition 4.1-2 より同相写像であり、<InlineMath math="f" /> は埋め込みである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <p>
                埋め込みの具体例を、さらに見てみます。
            </p>
            <ContentBox type="example" title="Example 4.4-2 (開区間・閉区間の包含写像)">
                <p>包含写像 <InlineMath math="(0, 1) \hookrightarrow \mathbb{R}" /> は開写像であり、<InlineMath math="[0, 1] \hookrightarrow \mathbb{R}" /> は閉写像である（<InlineMath math="[0, 1]" /> の閉集合は <InlineMath math="\mathbb{R}" /> の閉集合である）。いずれも連続な単射であるから、Proposition 4.4-1 (3) より埋め込みである。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">位相的不変量の応用</h2>

            <p>
                位相的不変量を用いることで、具体的な空間の分類が可能になります。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (切断点による図形の区別)">
                <p>アルファベットの「Y」と「I」を線図形とみなすと、これらは同相でない。「Y」は3本の枝が交わる中心点 <InlineMath math="c" /> をもち、<InlineMath math="c" /> を取り除くと3つの連結な部分に分かれる（第8章の連結性）。一方「I」（線分 <InlineMath math="[0, 1]" />）は、どの点 <InlineMath math="p" /> を取り除いても高々2つの連結な部分にしか分かれない。同相写像は、点を取り除いた空間の同相も与え、連結な部分の個数を保つから、これらは同相でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">距離化定理への展望</h2>

            <p>
                位相空間が「いつ距離空間として扱えるか」という問題は、トポロジーの歴史における大きなテーマでした。
            </p>

            <ContentBox type="remark" title="ウリゾーンの距離化定理">
                <p>
                    <strong>ウリゾーンの距離化定理 (Urysohn's Metrization Theorem)</strong>：
                    第2可算公理を満たす正規空間（T4空間）は、必ず距離化可能である。
                </p>
                <p className="mt-4">
                    この定理の証明の核心は、そのような空間をヒルベルト空間 <InlineMath math="\ell^2" /> という非常に大きな「標準的な」距離空間の中に<strong>埋め込む</strong>ことができる、という事実にあります。
                    抽象的な位相空間を、具体的な距離空間の部分集合として「実現」できることを保証する、埋め込み概念の強力な応用例です。
                </p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「埋め込みと位相的不変量の応用」について見てきました。最後に、要点をまとめておきます。次の第5章では「空間の構成（部分・積・商）」を学びます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>埋め込み</strong>は、もとの空間の位相構造を完全に保ったまま大きな空間に送り込む写像である。</li>
                    <li>不変量を用いることで、複雑な図形やグラフの同相・非同相を判定できる。</li>
                    <li>埋め込みの理論は、「位相空間を既知の空間（距離空間など）の部分集合として捉え直す」ための基礎となる。</li>
                    <li>埋め込みは、部分空間への包含写像や、連続な単射であって開写像または閉写像であるものを含み、合成で閉じている。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
